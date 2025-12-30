import { useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import Modal from "react-modal";

import { fetchImages } from "./api/unsplash";

import SearchBar from "./components/SearchBar/SearchBar";
import ImageGallery from "./components/ImageGallery/ImageGallery";
import Loader from "./components/Loader/Loader";
import ErrorMessage from "./components/ErrorMessage/ErrorMessage";
import LoadMoreBtn from "./components/LoadMoreBtn/LoadMoreBtn";
import ImageModal from "./components/ImageModal/ImageModal";

import css from "./App.module.css";

Modal.setAppElement("#root");

export default function App() {
  const [query, setQuery] = useState("");
  const [images, setImages] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);

  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);

  const [selectedImage, setSelectedImage] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    if (!query) return;

    async function load() {
      try {
        setIsError(false);
        setIsLoading(true);

        const { results, totalPages } = await fetchImages(query, page, 12);
        setTotalPages(totalPages);

        setImages((prev) => (page === 1 ? results : [...prev, ...results]));
      } catch (e) {
        setIsError(true);
      } finally {
        setIsLoading(false);
      }
    }

    load();
  }, [query, page]);

  const handleSubmit = (value) => {
    const nextQuery = value.trim();
    if (!nextQuery) {
      toast.error("Введи текст для пошуку зображень");
      return;
    }

    setQuery(nextQuery);
    setImages([]);
    setPage(1);
    setTotalPages(0);
  };

  const handleOpenModal = (img) => {
    setSelectedImage(img);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedImage(null);
  };

  const canLoadMore = images.length > 0 && page < totalPages;

  return (
    <div className={css.app}>
      <Toaster position="top-right" />
      <SearchBar onSubmit={handleSubmit} />

      {isError ? (
        <ErrorMessage />
      ) : (
        <>
          {images.length > 0 && (
            <ImageGallery items={images} onImageClick={handleOpenModal} />
          )}

          {isLoading && <Loader />}

          {canLoadMore && !isLoading && (
            <LoadMoreBtn onClick={() => setPage((p) => p + 1)} />
          )}
        </>
      )}

      <ImageModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        image={selectedImage}
      />
    </div>
  );
}
