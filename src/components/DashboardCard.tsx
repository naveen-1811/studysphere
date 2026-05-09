import { motion } from 'framer-motion';

interface DashboardCardProps {
  title: string;
  value: string;
  icon: React.ComponentType<{ className?: string }>;
  gradient: string;
}

export default function DashboardCard({
  title,
  value,
  icon: Icon,
  gradient,
}: DashboardCardProps) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className={`backdrop-blur-xl bg-gradient-to-br ${gradient}/10 border border-white/20 rounded-xl p-6 shadow-xl hover:shadow-2xl transition-all`}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-600 dark:text-gray-400 text-sm font-medium mb-2">
            {title}
          </p>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">
            {value}
          </p>
        </div>
        <div className={`h-12 w-12 rounded-lg bg-gradient-to-br ${gradient} flex items-center justify-center shadow-lg`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
      </div>
    </motion.div>
  );
}
