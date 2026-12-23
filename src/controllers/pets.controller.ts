import type {Request, Response} from 'express';
import {pets} from '../data/pets.js';
import type {Pet} from '../data/pets.js';

type PetQueryParam = {
  type?: string,
  gender?: 'male' | 'female',
  isAvailable?: 'true' | 'false',
  minAge?: string,
  maxAge?: string
}

export const getPet = (
  req: Request<{}, unknown, {}, PetQueryParam>,
  res: Response<Pet[]>
): void => {
  const { type, gender, isAvailable, maxAge, minAge } = req.query;

  const filterPets = pets.filter((pet: Pet) => {

    const matchType = !type || type.toLowerCase() === pet.type.toLowerCase();

    const matchGender = !gender || gender.toLowerCase() === pet.gender.toLowerCase();

    const matchAdopted = !isAvailable || pet.isAvailable === (isAvailable === "true")

    const matchMaxAge = !maxAge || pet.age <= Number(maxAge)

    const matchMinAge = !minAge || pet.age >= Number(minAge)

    return matchAdopted && matchGender && matchType && matchMaxAge && matchMinAge
  })
  
  res.json(filterPets)
}

export const getPetById = (
  req: Request<{id:string}>,
  res: Response<Pet| {message: string}>
): void => {
  const pet: Pet | undefined = pets.find((p: Pet): boolean => p.id === Number(req.params.id));
  if(!pet){
    res.status(404)
       .json({message: "No any pet found from that id"})
  }
  res.json(pet)
}