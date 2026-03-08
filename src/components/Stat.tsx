type Props = {
  title: string;
  value: string;
};

const Stat = ({ title, value }: Props) => {
  return (
    <div className="bg-white dark:bg-slate-900 p-6 rounded-xl shadow">
      <p className="text-sm text-slate-500 mb-1">{title}</p>
      <p className="text-xl font-semibold">{value}</p>
    </div>
  );
};

export default Stat;
