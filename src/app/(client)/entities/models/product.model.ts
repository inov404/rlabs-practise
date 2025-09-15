export interface IProduct {
  id: number;
  slug: string;
  title: string;
  isAviable: boolean;
  price: number;
  description: string;
  category: ICategory;
  image: string;
  rating: number;
}

export interface ICategory {
  id: number;
  name: string;
}

export interface IProductsResponse {
  docs: IProduct[];
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  limit: number;
  nextPage: number;
  page: number;
  pagingCounter: number;
  prevPage: number;
  totalDocs: number;
  totalPages: number;
}
