'use client';

import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

interface PreviewModalProps {
  open: boolean;
  onClose: () => void;
  programs: {
    title: string;
    description: string;
    subprograms?: {
      title: string;
      description: string;
      types?: {
        title: string;
        description: string;
      }[];
    }[];
  }[];
}

export default function ModalPreview({ open, onClose, programs }: PreviewModalProps) {
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-7xl">
        <DialogHeader>
          <DialogTitle>📊 Preview Programs, Subprograms & Types</DialogTitle>
        </DialogHeader>

        <ScrollArea className="h-[500px]">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Program Title</TableHead>
                <TableHead>Program Description</TableHead>
                <TableHead>Subprogram Title</TableHead>
                <TableHead>Subprogram Description</TableHead>
                <TableHead>Type Title</TableHead>
                <TableHead>Type Description</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {programs.map((program, pIdx) =>
                program.subprograms?.length ? (
                  program.subprograms.map((sub, sIdx) =>
                    sub.types?.length ? (
                      sub.types.map((type, tIdx) => (
                        <TableRow key={`${pIdx}-${sIdx}-${tIdx}`}>
                          <TableCell>{sIdx === 0 && tIdx === 0 ? program.title : ''}</TableCell>
                          <TableCell>{sIdx === 0 && tIdx === 0 ? program.description : ''}</TableCell>
                          <TableCell>{tIdx === 0 ? sub.title : ''}</TableCell>
                          <TableCell>{tIdx === 0 ? sub.description : ''}</TableCell>
                          <TableCell>{type.title}</TableCell>
                          <TableCell>{type.description}</TableCell>
                        </TableRow>
                      ))
                    ) : (
                      <TableRow key={`${pIdx}-${sIdx}-no-type`}>
                        <TableCell>{sIdx === 0 ? program.title : ''}</TableCell>
                        <TableCell>{sIdx === 0 ? program.description : ''}</TableCell>
                        <TableCell>{sub.title}</TableCell>
                        <TableCell>{sub.description}</TableCell>
                        <TableCell colSpan={2} className="text-muted-foreground italic">
                          No Types
                        </TableCell>
                      </TableRow>
                    )
                  )
                ) : (
                  <TableRow key={`${pIdx}-no-sub`}>
                    <TableCell>{program.title}</TableCell>
                    <TableCell>{program.description}</TableCell>
                    <TableCell colSpan={4} className="text-muted-foreground italic">
                      No Subprograms
                    </TableCell>
                  </TableRow>
                )
              )}
            </TableBody>
          </Table>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
