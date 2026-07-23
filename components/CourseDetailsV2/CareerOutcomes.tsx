interface CareerOutcomesProps {
  careers: any[];
}

export default function CareerOutcomes({ careers }: CareerOutcomesProps) {
  if (!careers?.length) return null;

  return (
    <div className="bg-white rounded-3xl border shadow-sm p-6">
      <h3 className="text-xl font-semibold mb-5">Career Opportunities</h3>

      <div className="mb-5 rounded-2xl bg-gradient-to-r from-orange-400 to-orange-500 p-5 text-white shadow-lg">
        <p className="text-sm opacity-90">Average Starting Salary</p>

        <h4 className="mt-2 text-3xl font-bold">3-6 LPA</h4>

        <p className="mt-1 text-sm opacity-90">Based on role & experience</p>
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        {careers.map((career) => (
          <div
            key={career._id}
            className="
              rounded-2xl
              border
              p-5
              bg-gradient-to-br
              from-orange-50
              to-white
              hover:shadow-lg
              transition-all
            "
          >
            <h4 className="font-semibold text-lg">{career.role}</h4>

            {career.salaryRange && (
              <p className="text-orange-600 font-medium mt-2">
                {career.salaryRange}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
