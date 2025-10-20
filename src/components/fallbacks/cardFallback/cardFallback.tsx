import Skeleton from "@mui/material/Skeleton";

export default function CardFallback() {
  return (
    <div className="bg-white rounded-[4px] overflow-hidden shadow-sm max-w-sm w-full">
      <div className="px-6 py-3 !pt-5">
        <div className="flex">
          <Skeleton
            variant="text"
            className="w-[100px] h-[20px]"
            animation="pulse"
          />
          <Skeleton
            variant="text"
            className="w-[20px] h-[22px]"
            animation="pulse"
          />
        </div>
        <div className="flex flex-col">
          <Skeleton
            variant="text"
            className="w-full h-[22px]"
            animation="pulse"
          />
          <Skeleton
            variant="text"
            className="w-[50%] h-[22px]"
            animation="pulse"
          />
          <Skeleton
            variant="text"
            className="w-[20%] h-[22px] mt-10"
            animation="pulse"
          />
          <Skeleton
            variant="text"
            className="w-[20px] h-[22px] mt-10"
            animation="pulse"
          />
        </div>
      </div>
    </div>
  );
}
