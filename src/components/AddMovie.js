import React, { useState } from "react";
import "./AddMovie.css";

const AddMovie = ({ onAddMovie }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [posterURL, setPosterURL] = useState("");
  const [rating, setRating] = useState("");
  const [showForm, setShowForm] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (title && description && posterURL && rating) {
      onAddMovie({
        id: Date.now(),
        title,
        description,
        posterURL,
        rating: parseFloat(rating),
      });
      setTitle("");
      setDescription("");
      setPosterURL("");
      setRating("");
      setShowForm(false);
    }
  };

  return (
    <div className="add-movie-container">
      <button onClick={() => setShowForm(!showForm)} className="toggle-btn">
        {showForm ? "Cancel" : "+ Add New Movie"}
      </button>

      {showForm && (
        <form onSubmit={handleSubmit} className="add-movie-form">
          <input
            type="text"
            placeholder="Movie Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <textarea
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
          <input
            type="url"
            placeholder="Poster URL"
            value={posterURL}
            onChange={(e) => setPosterURL(e.target.value)}
            required
          />
          <input
            type="number"
            placeholder="Rating (0-10)"
            min="0"
            max="10"
            step="0.1"
            value={rating}
            onChange={(e) => setRating(e.target.value)}
            required
          />
          <button type="submit" className="submit-btn">
            Add Movie
          </button>
        </form>
      )}
    </div>
  );
};

export default AddMovie;
