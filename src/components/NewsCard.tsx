// src/components/NewsCard.tsx
import { NewsItem } from "@/data/news";

interface NewsCardProps {
  item: NewsItem;
}

const NewsCard = ({ item }: NewsCardProps) => {
  return (
    // 이 div가 카드 하나의 디자인 전체를 결정합니다.
    // rounded-lg: 둥근 모서리
    // shadow-md: 그림자 효과로 입체감 부여
    // p-6: 카드 안쪽의 넉넉한 여백
    <div className="bg-white rounded-lg p-6 flex flex-col gap-4 h-full border border-gray-200 shadow-md hover:shadow-lg transition-shadow">
      <h3 className="text-lg font-semibold text-gray-800">{item.title}</h3>
      <p className="text-gray-500 text-sm flex-grow">{item.summary}</p>
      <div>
        <span className="bg-orange-100 text-orange-700 text-xs font-semibold px-2.5 py-1 rounded-full">
          {item.category}
        </span>
      </div>
    </div>
  );
};

export default NewsCard;