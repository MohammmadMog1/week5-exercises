interface Entity {
  id: string;
}

export class GenericRepository<T extends Entity> {
  private items: Map<string, T>;

  constructor() {
    this.items = new Map<string, T>();
  }
  //add()
  add(entity: T): boolean {
    if (this.items.has(entity.id)) {
      throw Error("Entity already exists");
    }
    this.items.set(entity.id, entity);
    return true;
  }

  // findById()
  findById(id: string): T | undefined {
    if (!this.items.has(id)) {
      throw Error("Entity not exists");
    }
    return this.items.get(id);
  }

  // list()
  list(): T[] {
    const vlaues = [...this.items.values()];
    // if (vlaues.length === 0) {
    //   return "Entity is Empty";
    // }
    return vlaues;
  }

  // update()
  update(id: string, entity: T): T {
    if (!this.items.has(id)) {
      throw Error("Entity not exists");
    } else if (id !== entity.id) {
      throw Error(`The ID: ${id} Not Equal This ${entity.id}`);
    }

    this.items.set(id, entity);
    return entity;
  }

  // remove()
  remove(id: string): boolean {
    if (!this.items.has(id)) {
      throw Error("Entity not exists");
    }
    return this.items.delete(id);
  }
}

interface IUser extends Entity {
  name: string;
  email: string;
}

const user: IUser = {
  id: "user-1",
  name: "Mohammad",
  email: "Mohammad@gmail.com",
};

const repository = new GenericRepository<IUser>();

repository.add(user);
// console.log(repository.findById("user-1"));
// console.log(repository.list());
console.log(repository.update("user-1", user));
