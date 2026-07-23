"use client";

import type { ReactNode } from "react";
import React, {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
} from "react";
import confetti, {
  Options as ConfettiOptions,
  GlobalOptions,
} from "canvas-confetti";
import { Button } from "@/components/ui/button";

type Api = {
  fire: (options?: ConfettiOptions, delay?: number) => void;
};

type Props = React.ComponentPropsWithRef<"canvas"> & {
  options?: ConfettiOptions;
  globalOptions?: GlobalOptions;
  manualstart?: boolean;
  children?: ReactNode;
};

export type ConfettiRef = Api | null;

// Confetti instance type
type ConfettiInstance = (opts?: ConfettiOptions) => void;

const ConfettiComponent = forwardRef<ConfettiRef, Props>((props, ref) => {
  const {
    options,
    globalOptions = { resize: true, useWorker: true },
    manualstart = false,
    children,
    ...rest
  } = props;

  const instanceRef = useRef<ConfettiInstance | null>(null);

  const canvasRef = useCallback(
    (node: HTMLCanvasElement) => {
      if (node) {
        if (instanceRef.current) return;
        instanceRef.current = confetti.create(node, { ...globalOptions });
      } else {
        instanceRef.current = null;
      }
    },
    [globalOptions],
  );

  const fire = useCallback(
    (opts: ConfettiOptions = {}, delay: number = 0) => {
      if (!instanceRef.current) return;
      if (delay > 0) {
        setTimeout(() => {
          instanceRef.current?.({ ...options, ...opts });
        }, delay);
      } else {
        instanceRef.current({ ...options, ...opts });
      }
    },
    [options],
  );

  useImperativeHandle(ref, () => ({ fire }), [fire]);

  useEffect(() => {
    if (!manualstart) {
      fire();
    }
  }, [manualstart, fire]);

  return (
    <canvas ref={canvasRef} {...rest}>
      {children}
    </canvas>
  );
});

ConfettiComponent.displayName = "Confetti";

export const Confetti = ConfettiComponent;

// Confetti Button with delay
interface ConfettiButtonProps extends React.ComponentProps<"button"> {
  options?: ConfettiOptions & GlobalOptions;
  delay?: number;
}

// export const ConfettiButton = ({
//   options,
//   children,
//   delay = 600,
//   ...props
// }: ConfettiButtonProps) => {
//   const handleClick = () => {
//     setTimeout(() => {
//       confetti({ ...options, origin: { x: 0.5, y: 0.5 } });
//     }, delay);
//   };

export const ConfettiButton = ({
  options,
  children,
  delay = 600,
  ...props
}: ConfettiButtonProps) => {
  const handleClick = async () => {
    const confettiModule = await import("canvas-confetti");

    setTimeout(() => {
      confettiModule.default({
        ...options,
        origin: { x: 0.5, y: 0.5 },
      });
    }, delay);
  };

  return (
    <Button onClick={handleClick} {...props}>
      {children}
    </Button>
  );
};
