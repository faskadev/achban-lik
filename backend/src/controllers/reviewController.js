import { Review } from "../models/index.js";

export const addReview = async (req, res) => {
  const { restaurantId, rating, comment, experienceDate } = req.body;

  const exists = await Review.findOne({
    where: { userId: req.user.id, restaurantId },
  });

  if (exists)
    return res.status(400).json({ message: "Already reviewed" });

  const review = await Review.create({
    userId: req.user.id,
    restaurantId,
    rating,
    comment,
    experienceDate,
  });

  res.status(201).json(review);
};

export const myReviews = async (req, res) => {
  const reviews = await Review.findAll({
    where: { userId: req.user.id },
  });
  res.json(reviews);
};

export const deleteReview = async (req, res) => {
  await Review.destroy({
    where: { id: req.params.id, userId: req.user.id },
  });
  res.sendStatus(204);
};
