import { faker } from '@faker-js/faker';
import { AppDataSource } from './data-source';
import { Owner } from './owners/owner.model';
import { Cat } from './cats/cat.model';

async function seed() {
  await AppDataSource.initialize();

  const ownerRepo = AppDataSource.getRepository(Owner);
  const catRepo = AppDataSource.getRepository(Cat);

  const owners = await ownerRepo.save(
    Array.from({ length: 20 }, () =>
      ownerRepo.create({ name: faker.person.fullName() }),
    ),
  );

  const cats = Array.from({ length: 50 }, () =>
    catRepo.create({
      name: faker.animal.cat(),
      age: faker.number.int({ min: 1, max: 15 }),
      breed: faker.helpers.arrayElement([
        'Tabby',
        'Siamese',
        'Persian',
        'Maine Coon',
        'British Shorthair',
      ]),
      ownerId: faker.helpers.arrayElement(owners).id,
    }),
  );
  await catRepo.save(cats);

  console.log(`Seeded ${owners.length} owners and ${cats.length} cats.`);
  await AppDataSource.destroy();
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
