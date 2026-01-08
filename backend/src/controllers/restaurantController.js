import { Restaurant, Review, Image } from "../models/index.js";

export const getRestaurants = async (req, res) => {
  const { city, specialization } = req.query;

  const restaurants = await Restaurant.findAll({
    where: {
      ...(city && { city }),
      ...(specialization && { specialization }),
    },
    include: [Review, Image],
  });

  res.json(restaurants);
};

export const getRestaurantById = async (req, res) => {
  const restaurant = await Restaurant.findByPk(req.params.id, {
    include: [Review, Image],
  });

  if (!restaurant) return res.sendStatus(404);
  res.json(restaurant);
};
