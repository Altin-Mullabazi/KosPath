import React from "react";
import { CheckCircle2, Award } from "lucide-react";

interface SkillBadgeProps {
  name: string;
  verified: boolean;
  level: string;
  source?: string;
}

export const SkillBadge: React.FC<SkillBadgeProps> = ({ 
  name, 
  verified, 
  level,
  source 
}) => {
  const levelMap: { [key: string]: string } = {
    Beginner: "bg-blue-50 text-blue-700 border-blue-200",
    Intermediate: "bg-indigo-50 text-indigo-700 border-indigo-200",
    Advanced: "bg-purple-50 text-purple-700 border-purple-200",
  };
  
  const levelColors = levelMap[level] || levelMap.Beginner;

  const levelIcons: { [key: string]: string } = {
    Beginner: "⭐",
    Intermediate: "⭐⭐",
    Advanced: "⭐⭐⭐",
  };
  
  const levelIcon = levelIcons[level] || "⭐";

  return (
    <div className={`flex items-center gap-2 px-4 py-2.5 rounded-full border-2 ${levelColors} transition hover:shadow-md`}>
      {verified ? (
        <CheckCircle2 size={16} className="text-green-600 flex-shrink-0" />
      ) : (
        <Award size={16} className="text-blue-600 flex-shrink-0" />
      )}
      <div className="flex-1">
        <p className="font-medium text-sm">{name}</p>
        <p className="text-xs opacity-75">{levelIcon} {level}</p>
      </div>
      {verified && source && (
        <span className="text-xs font-semibold px-2 py-1 bg-green-200 text-green-800 rounded">
          Verified
        </span>
      )}
    </div>
  );
};
