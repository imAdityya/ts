export type Pet = {
      "id": number,
      "name": string,
      "type": string,
      "breed": string,
      "age": number,
      "dob"?: string | number,
      "gender": string,
      "color": string,
      "weight": number,
      "isVaccinated": boolean,
      "isAvailable": boolean,
      "price": number,
      "owner": {
        "name": string,
        "email": string,
        "phone": string,
        "address"?: string | number
      }
}

export const pets: pet[] = [
    {
      "id": 1,
      "name": "Buddy",
      "type": "Dog",
      "breed": "Golden Retriever",
      "age": 3,
      "dob": "Dec 14 2024",
      "gender": "Male",
      "color": "Golden",
      "weight": 28.5,
      "isVaccinated": true,
      "isAvailable": true,
      "price": 15000,
      "owner": {
        "name": "Rahul Sharma",
        "email": "rahul@example.com",
        "phone": "+919876543210"
      }
    },
    {
      "id": 2,
      "name": "Luna",
      "type": "Cat",
      "breed": "Persian",
      "age": 2,
      "gender": "Female",
      "color": "White",
      "weight": 4.2,
      "isVaccinated": true,
      "isAvailable": false,
      "price": 8000,
      "owner": {
        "name": "Priya Singh",
        "email": "priya@example.com",
        "phone": "+919876543211"
      }
    },
    {
      "id": 3,
      "name": "Charlie",
      "type": "Dog",
      "breed": "German Shepherd",
      "age": 4,
      "gender": "Male",
      "color": "Black and Tan",
      "weight": 32,
      "isVaccinated": true,
      "isAvailable": true,
      "price": 20000,
      "owner": {
        "name": "Amit Kumar",
        "email": "amit@example.com",
        "phone": "+919876543212"
      }
    },
    {
      "id": 4,
      "name": "Milo",
      "type": "Cat",
      "breed": "Siamese",
      "age": 1,
      "gender": "Male",
      "color": "Cream",
      "weight": 3.5,
      "isVaccinated": false,
      "isAvailable": true,
      "price": 6000,
      "owner": {
        "name": "Neha Verma",
        "email": "neha@example.com",
        "phone": "+919876543213"
      }
    },
    {
      "id": 5,
      "name": "Coco",
      "type": "Rabbit",
      "breed": "Holland Lop",
      "age": 1,
      "gender": "Female",
      "color": "Brown",
      "weight": 2.1,
      "isVaccinated": true,
      "isAvailable": true,
      "price": 2500,
      "owner": {
        "name": "Vikash Yadav",
        "email": "vikash@example.com",
        "phone": "+919876543214"
      }
    },
    {
      "id": 6,
      "name": "Kiwi",
      "type": "Bird",
      "breed": "Budgerigar",
      "age": 2,
      "gender": "Female",
      "color": "Green and Yellow",
      "weight": 0.04,
      "isVaccinated": false,
      "isAvailable": true,
      "price": 1200,
      "owner": {
        "name": "Anjali Gupta",
        "email": "anjali@example.com",
        "phone": "+919876543215"
      }
    },
    {
      "id": 7,
      "name": "Rocky",
      "type": "Dog",
      "breed": "Labrador",
      "age": 5,
      "gender": "Male",
      "color": "Black",
      "weight": 30,
      "isVaccinated": true,
      "isAvailable": false,
      "price": 18000,
      "owner": {
        "name": "Suresh Patel",
        "email": "suresh@example.com",
        "phone": "+919876543216"
      }
    }
  ]

