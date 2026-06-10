import axios from "axios";
import dotenv from "dotenv";

dotenv.config();
console.log("TOKEN =", process.env.TOKEN);

const headers = {
  Authorization: `Bearer ${process.env.TOKEN}`
};

export async function getDepots() {
  const response = await axios.get(
    "http://4.224.186.213/evaluation-service/depots",
    { headers }
  );

  return response.data.depots;
}

export async function getVehicles() {
  const response = await axios.get(
    "http://4.224.186.213/evaluation-service/vehicles",
    { headers }
  );

  return response.data.vehicles;
}