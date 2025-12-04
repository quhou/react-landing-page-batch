import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import { useParams, Link } from "react-router-dom";
import ButtonLink from "../data/buttonLink.json"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const snakeToPascal = (snakeStr: string) => {
  if (!snakeStr || typeof snakeStr !== 'string') {
    return '';
  }

  return snakeStr
    .split('_')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
}

export const toSnake = (str: string) =>
  str.trim().toLowerCase().replace(/\s+/g, "_");

export const getKeyword = () => {
  const params = useParams();
  return params["*"] || "";
}

export function isMatchAiTools() {
  const params = useParams();
  const path = params["*"];

  const isMatch = ButtonLink.some((item) => toSnake(Object.keys(item)[0]) === path)

  return isMatch
};

export function getTryButtonLink() {
  return isMatchAiTools() ? "https://wavespeed.ai/studio/ecommerce" : "https://wavespeed.ai/studio"
}
