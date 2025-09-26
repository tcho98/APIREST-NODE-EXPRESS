import express from "express";
import {
  listPets,
  getPet,
  editPet,
  addPet,
  deletePet,
} from "../controllers/pets.controllers.js";

const router = express.Router();

// Define routes for pets
router.get("/", listPets); // List all pets

router.get("/:id", getPet); // Get a pet

router.put("/:id", editPet); // Update a pet by ID

router.post("/", addPet); // Add a new pet

router.delete("/:id", deletePet); // Delete a pet

export default router;
