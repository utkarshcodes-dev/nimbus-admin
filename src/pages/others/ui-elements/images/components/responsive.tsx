export default function ResponsiveImage() {
  return (
    <div className="relative">
      <div className="overflow-hidden">
        <img
          src={import.meta.env.BASE_URL + "images/grid-image/image-01.png"}
          alt="Cover"
          className="w-full rounded-xl border border-gray-200 dark:border-gray-800"
        />
      </div>
    </div>
  );
}
