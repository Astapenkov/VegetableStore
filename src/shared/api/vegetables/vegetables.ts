import { apiBaseHttp } from "../api";
import type { Vegetables } from "./vegetables.type";

export async function getVegetables() {
  const response = await apiBaseHttp.get<Vegetables[]>("products.json").json();
  return response;
}
