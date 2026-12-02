import { GenericRepository } from "../Exercise/Ex1-generic_in_memory_repository";

interface IUser {
  id: string;
  name: string;
  email: string;
}

const createUser = (id: string, name = "Mohammad"): IUser => ({
  id,
  name,
  email: `${name.toLowerCase()}@gmail.com`,
});

describe("GenericRepository", () => {
  describe("add", () => {
    it("adds a new item successfully", () => {
      const repository = new GenericRepository<IUser>();
      const user = createUser("user-1");

      expect(repository.add(user)).toBe(true);
      expect(repository.findById("user-1")).toEqual(user);
    });

    it("throws when adding an item with a duplicate ID", () => {
      const repository = new GenericRepository<IUser>();
      const user = createUser("user-1");
      repository.add(user);

      expect(() => repository.add(createUser("user-1", "Other"))).toThrow(
        "Entity already exists",
      );
      expect(repository.findById("user-1")).toEqual(user);
    });
  });

  describe("findById", () => {
    it("finds an existing item", () => {
      const repository = new GenericRepository<IUser>();
      const user = createUser("user-1");
      repository.add(user);

      expect(repository.findById("user-1")).toEqual(user);
    });

    it("throws when the ID does not exist", () => {
      const repository = new GenericRepository<IUser>();

      expect(() => repository.findById("missing")).toThrow("Entity not exists");
    });
  });

  describe("list", () => {
    it("returns all items", () => {
      const repository = new GenericRepository<IUser>();
      const users = [createUser("user-1"), createUser("user-2")];
      users.forEach((user) => repository.add(user));

      expect(repository.list()).toEqual(users);
    });

    it("returns an empty list when there are no items", () => {
      const repository = new GenericRepository<IUser>();

      expect(repository.list()).toEqual([]);
    });
  });

  describe("update", () => {
    it("updates an existing item", () => {
      const repository = new GenericRepository<IUser>();
      repository.add(createUser("user-1"));
      const updatedUser = createUser("user-1", "Updated");

      expect(repository.update("user-1", updatedUser)).toEqual(updatedUser);
      expect(repository.findById("user-1")).toEqual(updatedUser);
    });

    it("throws when updating an item that does not exist", () => {
      const repository = new GenericRepository<IUser>();

      expect(() => repository.update("missing", createUser("missing"))).toThrow(
        "Entity not exists",
      );
    });

    it("throws when the provided ID differs from the item's ID", () => {
      const repository = new GenericRepository<IUser>();
      repository.add(createUser("user-1"));

      expect(() => repository.update("user-1", createUser("user-2"))).toThrow(
        "The ID: user-1 Not Equal This user-2",
      );
    });
  });

  describe("remove", () => {
    it("removes an existing item", () => {
      const repository = new GenericRepository<IUser>();
      repository.add(createUser("user-1"));

      expect(repository.remove("user-1")).toBe(true);
      expect(repository.list()).toEqual([]);
    });

    it("throws when removing an item that does not exist", () => {
      const repository = new GenericRepository<IUser>();

      expect(() => repository.remove("missing")).toThrow("Entity not exists");
    });
  });
});
