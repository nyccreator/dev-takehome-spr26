/* eslint-disable @typescript-eslint/no-explicit-any */
// ^ disable rules because we are validating anys to make sure it conforms else erroring
import { getDatabaseConnection } from "@/db/mongodb";
import { InvalidInputError } from "@/lib/errors/inputExceptions";
import { ItemRequest, RequestStatus } from "@/lib/types/request";
import { validateCreateItemRequest } from "@/lib/validation/requests";

export async function createNewRequest(request: any): Promise<ItemRequest> {
  const validatedRequest = validateCreateItemRequest(request);
  if (!validatedRequest) {
    throw new InvalidInputError("created item request");
  }
  const requests = await getDatabaseConnection();
  const date = new Date();
  const newRequest = {
    requestorName: validatedRequest.requestorName,
    itemRequested: validatedRequest.itemRequested,
    createdDate: date,
    lastEditedDate: date,
    status: RequestStatus.PENDING,
  };
  const result = await requests.insertOne(newRequest);
  return { _id: result.insertedId, ...newRequest } as ItemRequest;
}
