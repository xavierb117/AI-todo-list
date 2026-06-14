let nextId = 1;

export const HomeTask = [];
export const DeletedTask = [];
export const CompletedTask = [];

export function generateId() {
  return nextId++;
}
