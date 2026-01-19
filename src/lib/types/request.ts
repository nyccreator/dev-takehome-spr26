import { ObjectId } from "mongodb";

export enum RequestStatus {
  PENDING = "pending",
  APPROVED = "approved",
  COMPLETED = "completed",
  REJECTED = "rejected",
}

export interface ItemRequest {
  _id: ObjectId;
  requestorName: string;
  itemRequested: string;
  createdDate: Date;
  lastEditedDate: Date | null;
  status: RequestStatus;
}

export interface CreateItemRequest {
  requestorName: string;
  itemRequested: string;
}

export interface EditStatusRequest {
  id: string;
  status: RequestStatus;
}

export interface BatchEditStatusRequest {
  ids: string[];
  status: RequestStatus;
}

export interface BatchDeleteRequest {
  ids: string[];
}
