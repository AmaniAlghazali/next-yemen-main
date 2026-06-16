import { AiFillStar, AiOutlineStar, AiFillFire } from "react-icons/ai";

export default function Rating({ value = 0, count, size = 14 }) {
  const stars = Math.round(value);
  return (
    <div className="flex items-center gap-1.5">
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map(i => (
          i <= stars
            ? <AiFillStar key={i} size={size} className="text-amber-400" />
            : <AiOutlineStar key={i} size={size} className="text-gray-600" />
        ))}
      </div>
      {count !== undefined && (
        <span className="text-xs text-gray-500">({count.toLocaleString()})</span>
      )}
    </div>
  );
}
