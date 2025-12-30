import css from "./ImageCard.module.css";

export default function ImageCard({ item, onClick }) {
  return (
    <div className={css.card} onClick={onClick} role="button" tabIndex={0}>
      <img
        className={css.image}
        src={item.urls.small}
        alt={item.alt_description || "Image"}
        loading="lazy"
      />
    </div>
  );
}
