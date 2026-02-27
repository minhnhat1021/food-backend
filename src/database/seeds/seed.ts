import { Ingredient } from 'src/entities/ingredient.entity';
import { AppDataSource } from '../data-source';
import { Dish } from 'src/entities/dish.entity';
import { RecipeItem } from 'src/entities/recipe-item.entity';


async function seed() {
  await AppDataSource.initialize();
  const ingredientRepo = AppDataSource.getRepository(Ingredient);
  const dishRepo = AppDataSource.getRepository(Dish);

  // xóa data cũ (theo thứ tự để tránh FK constraint)
  await AppDataSource.query('DELETE FROM "RecipeItems"');
  await AppDataSource.query('DELETE FROM "OrderItems"');
  await AppDataSource.query('DELETE FROM "Orders"');
  await AppDataSource.query('DELETE FROM "Dishes"');
  await AppDataSource.query('DELETE FROM "Ingredients"');


  // tạo nguyên liệu
  const ingredientsData = [
    { name: 'Thịt bò', unit: 'GRAM', stockQuantity: 5000 },
    { name: 'Thịt gà', unit: 'GRAM', stockQuantity: 4000 },
    { name: 'Thịt heo', unit: 'GRAM', stockQuantity: 4000 },
    { name: 'Tôm', unit: 'GRAM', stockQuantity: 2000 },
    { name: 'Trứng gà', unit: 'CAI', stockQuantity: 100 },
    { name: 'Bánh mì burger', unit: 'CAI', stockQuantity: 150 },
    { name: 'Cơm trắng', unit: 'GRAM', stockQuantity: 5000 },
    { name: 'Mì ý', unit: 'GRAM', stockQuantity: 3000 },
    { name: 'Bánh phở', unit: 'GRAM', stockQuantity: 3000 },
    { name: 'Cà chua', unit: 'GRAM', stockQuantity: 2000 },
    { name: 'Xà lách', unit: 'GRAM', stockQuantity: 1500 },
    { name: 'Hành tây', unit: 'GRAM', stockQuantity: 1000 },
    { name: 'Phô mai', unit: 'GRAM', stockQuantity: 800 },
    { name: 'Sốt cà chua', unit: 'ML', stockQuantity: 2000 },
    { name: 'Nước mắm', unit: 'ML', stockQuantity: 1000 },
    { name: 'Dầu ăn', unit: 'ML', stockQuantity: 2000 },
    { name: 'Tỏi', unit: 'GRAM', stockQuantity: 500 },
    { name: 'Gừng', unit: 'GRAM', stockQuantity: 500 },
    { name: 'Hành lá', unit: 'GRAM', stockQuantity: 500 },
    { name: 'Bơ', unit: 'GRAM', stockQuantity: 1000 },
  ];

  const ingredients = await ingredientRepo.save(
    ingredientsData.map((i) => ingredientRepo.create(i)),
  );
  console.log(`Tạo thành công ${ingredients.length} nguyên liệu`);

  // tìm nguyên liệu theo tên
  const ing = (name: string) => ingredients.find((i) => i.name === name)!;
  console.log('ing', ing('Thịt bò'))
  // tạo món ăn
  
  const dishesData = [
    {
      name: 'Burger Bò Classic',
      description: 'Burger bò classic với phô mai và rau tươi',
      price: 75000,
      recipeItems: [
        { ingredient: ing('Thịt bò'), quantityRequired: 150 },
        { ingredient: ing('Bánh mì burger'), quantityRequired: 2 },
        { ingredient: ing('Cà chua'), quantityRequired: 30 },
        { ingredient: ing('Xà lách'), quantityRequired: 20 },
        { ingredient: ing('Phô mai'), quantityRequired: 25 },
      ],
    },
    {
      name: 'Burger Gà Crispy',
      description: 'Burger gà giòn thơm ngon',
      price: 65000,
      recipeItems: [
        { ingredient: ing('Thịt gà'), quantityRequired: 120 },
        { ingredient: ing('Bánh mì burger'), quantityRequired: 2 },
        { ingredient: ing('Xà lách'), quantityRequired: 20 },
        { ingredient: ing('Cà chua'), quantityRequired: 20 },
        { ingredient: ing('Sốt cà chua'), quantityRequired: 30 },
      ],
    },
    {
      name: 'Burger Bò Phô Mai',
      description: 'Burger bò double phô mai béo ngậy',
      price: 85000,
      recipeItems: [
        { ingredient: ing('Thịt bò'), quantityRequired: 200 },
        { ingredient: ing('Bánh mì burger'), quantityRequired: 2 },
        { ingredient: ing('Phô mai'), quantityRequired: 50 },
        { ingredient: ing('Hành tây'), quantityRequired: 30 },
        { ingredient: ing('Xà lách'), quantityRequired: 20 },
      ],
    },
    {
      name: 'Mì Ý Bò Bằm',
      description: 'Spaghetti Bolognese truyền thống',
      price: 85000,
      recipeItems: [
        { ingredient: ing('Mì ý'), quantityRequired: 200 },
        { ingredient: ing('Thịt bò'), quantityRequired: 100 },
        { ingredient: ing('Sốt cà chua'), quantityRequired: 150 },
        { ingredient: ing('Hành tây'), quantityRequired: 50 },
        { ingredient: ing('Tỏi'), quantityRequired: 10 },
      ],
    },
    {
      name: 'Mì Ý Gà Nấm',
      description: 'Spaghetti gà sốt kem thơm ngon',
      price: 80000,
      recipeItems: [
        { ingredient: ing('Mì ý'), quantityRequired: 200 },
        { ingredient: ing('Thịt gà'), quantityRequired: 120 },
        { ingredient: ing('Bơ'), quantityRequired: 20 },
        { ingredient: ing('Tỏi'), quantityRequired: 10 },
        { ingredient: ing('Hành tây'), quantityRequired: 40 },
      ],
    },
    {
      name: 'Cơm Gà Xối Mỡ',
      description: 'Cơm gà chiên giòn xối mỡ đặc trưng',
      price: 55000,
      recipeItems: [
        { ingredient: ing('Cơm trắng'), quantityRequired: 200 },
        { ingredient: ing('Thịt gà'), quantityRequired: 150 },
        { ingredient: ing('Dầu ăn'), quantityRequired: 50 },
        { ingredient: ing('Tỏi'), quantityRequired: 10 },
        { ingredient: ing('Nước mắm'), quantityRequired: 20 },
      ],
    },
    {
      name: 'Cơm Bò Lúc Lắc',
      description: 'Cơm bò lúc lắc sốt tiêu đen',
      price: 75000,
      recipeItems: [
        { ingredient: ing('Cơm trắng'), quantityRequired: 200 },
        { ingredient: ing('Thịt bò'), quantityRequired: 150 },
        { ingredient: ing('Hành tây'), quantityRequired: 50 },
        { ingredient: ing('Dầu ăn'), quantityRequired: 30 },
        { ingredient: ing('Nước mắm'), quantityRequired: 20 },
      ],
    },
    {
      name: 'Cơm Heo Nướng',
      description: 'Cơm sườn heo nướng mật ong',
      price: 60000,
      recipeItems: [
        { ingredient: ing('Cơm trắng'), quantityRequired: 200 },
        { ingredient: ing('Thịt heo'), quantityRequired: 150 },
        { ingredient: ing('Tỏi'), quantityRequired: 10 },
        { ingredient: ing('Nước mắm'), quantityRequired: 20 },
        { ingredient: ing('Dầu ăn'), quantityRequired: 20 },
      ],
    },
    {
      name: 'Phở Bò',
      description: 'Phở bò truyền thống nước dùng trong',
      price: 65000,
      recipeItems: [
        { ingredient: ing('Bánh phở'), quantityRequired: 200 },
        { ingredient: ing('Thịt bò'), quantityRequired: 100 },
        { ingredient: ing('Hành lá'), quantityRequired: 20 },
        { ingredient: ing('Gừng'), quantityRequired: 15 },
        { ingredient: ing('Hành tây'), quantityRequired: 30 },
      ],
    },
    {
      name: 'Phở Gà',
      description: 'Phở gà nước dùng ngọt thanh',
      price: 60000,
      recipeItems: [
        { ingredient: ing('Bánh phở'), quantityRequired: 200 },
        { ingredient: ing('Thịt gà'), quantityRequired: 100 },
        { ingredient: ing('Hành lá'), quantityRequired: 20 },
        { ingredient: ing('Gừng'), quantityRequired: 15 },
      ],
    },
    {
      name: 'Cơm Trứng Chiên',
      description: 'Cơm chiên trứng đơn giản thơm ngon',
      price: 35000,
      recipeItems: [
        { ingredient: ing('Cơm trắng'), quantityRequired: 200 },
        { ingredient: ing('Trứng gà'), quantityRequired: 2 },
        { ingredient: ing('Hành lá'), quantityRequired: 10 },
        { ingredient: ing('Dầu ăn'), quantityRequired: 20 },
        { ingredient: ing('Nước mắm'), quantityRequired: 10 },
      ],
    },
    {
      name: 'Cơm Tôm Rang',
      description: 'Cơm tôm rang tỏi thơm lừng',
      price: 70000,
      recipeItems: [
        { ingredient: ing('Cơm trắng'), quantityRequired: 200 },
        { ingredient: ing('Tôm'), quantityRequired: 150 },
        { ingredient: ing('Tỏi'), quantityRequired: 15 },
        { ingredient: ing('Dầu ăn'), quantityRequired: 20 },
        { ingredient: ing('Nước mắm'), quantityRequired: 15 },
      ],
    },
    {
      name: 'Trứng Ốp La',
      description: 'Trứng ốp la bơ vàng ươm',
      price: 25000,
      recipeItems: [
        { ingredient: ing('Trứng gà'), quantityRequired: 2 },
        { ingredient: ing('Bơ'), quantityRequired: 15 },
        { ingredient: ing('Nước mắm'), quantityRequired: 10 },
      ],
    },
    {
      name: 'Tôm Xào Tỏi',
      description: 'Tôm xào tỏi bơ thơm béo',
      price: 85000,
      recipeItems: [
        { ingredient: ing('Tôm'), quantityRequired: 200 },
        { ingredient: ing('Tỏi'), quantityRequired: 20 },
        { ingredient: ing('Bơ'), quantityRequired: 20 },
        { ingredient: ing('Nước mắm'), quantityRequired: 15 },
      ],
    },
    {
      name: 'Thịt Heo Kho Trứng',
      description: 'Thịt heo kho trứng nước dừa đậm đà',
      price: 65000,
      recipeItems: [
        { ingredient: ing('Thịt heo'), quantityRequired: 200 },
        { ingredient: ing('Trứng gà'), quantityRequired: 2 },
        { ingredient: ing('Nước mắm'), quantityRequired: 30 },
        { ingredient: ing('Hành tây'), quantityRequired: 30 },
      ],
    },
    {
      name: 'Gà Xào Gừng',
      description: 'Gà xào gừng cay nồng đặc trưng',
      price: 70000,
      recipeItems: [
        { ingredient: ing('Thịt gà'), quantityRequired: 200 },
        { ingredient: ing('Gừng'), quantityRequired: 20 },
        { ingredient: ing('Tỏi'), quantityRequired: 10 },
        { ingredient: ing('Dầu ăn'), quantityRequired: 20 },
        { ingredient: ing('Nước mắm'), quantityRequired: 20 },
      ],
    },
    {
      name: 'Bò Xào Hành Tây',
      description: 'Bò xào hành tây sốt dầu hào',
      price: 80000,
      recipeItems: [
        { ingredient: ing('Thịt bò'), quantityRequired: 200 },
        { ingredient: ing('Hành tây'), quantityRequired: 80 },
        { ingredient: ing('Tỏi'), quantityRequired: 10 },
        { ingredient: ing('Dầu ăn'), quantityRequired: 20 },
      ],
    },
    {
      name: 'Mì Xào Hải Sản',
      description: 'Mì xào tôm sốt cà chua',
      price: 90000,
      recipeItems: [
        { ingredient: ing('Mì ý'), quantityRequired: 200 },
        { ingredient: ing('Tôm'), quantityRequired: 150 },
        { ingredient: ing('Sốt cà chua'), quantityRequired: 100 },
        { ingredient: ing('Tỏi'), quantityRequired: 10 },
        { ingredient: ing('Dầu ăn'), quantityRequired: 20 },
      ],
    },
    {
      name: 'Salad Trứng Cà Chua',
      description: 'Salad tươi mát với trứng luộc và cà chua',
      price: 45000,
      recipeItems: [
        { ingredient: ing('Xà lách'), quantityRequired: 100 },
        { ingredient: ing('Cà chua'), quantityRequired: 50 },
        { ingredient: ing('Trứng gà'), quantityRequired: 2 },
        { ingredient: ing('Hành tây'), quantityRequired: 30 },
      ],
    },
    {
      name: 'Cơm Chiên Dương Châu',
      description: 'Cơm chiên kiểu Dương Châu đầy đủ topping',
      price: 55000,
      recipeItems: [
        { ingredient: ing('Cơm trắng'), quantityRequired: 200 },
        { ingredient: ing('Trứng gà'), quantityRequired: 2 },
        { ingredient: ing('Tôm'), quantityRequired: 50 },
        { ingredient: ing('Hành lá'), quantityRequired: 15 },
        { ingredient: ing('Dầu ăn'), quantityRequired: 20 },
        { ingredient: ing('Nước mắm'), quantityRequired: 10 },
      ],
    },
    {
      name: 'Phở Tôm',
      description: 'Phở tôm nước dùng ngọt thanh đặc biệt',
      price: 75000,
      recipeItems: [
        { ingredient: ing('Bánh phở'), quantityRequired: 200 },
        { ingredient: ing('Tôm'), quantityRequired: 120 },
        { ingredient: ing('Hành lá'), quantityRequired: 20 },
        { ingredient: ing('Gừng'), quantityRequired: 10 },
        { ingredient: ing('Nước mắm'), quantityRequired: 20 },
      ],
    },
    {
      name: 'Heo Xào Cà Chua',
      description: 'Thịt heo xào cà chua chua ngọt',
      price: 60000,
      recipeItems: [
        { ingredient: ing('Thịt heo'), quantityRequired: 150 },
        { ingredient: ing('Cà chua'), quantityRequired: 100 },
        { ingredient: ing('Hành tây'), quantityRequired: 40 },
        { ingredient: ing('Dầu ăn'), quantityRequired: 20 },
        { ingredient: ing('Nước mắm'), quantityRequired: 15 },
      ],
    },
    {
      name: 'Trứng Chiên Phô Mai',
      description: 'Trứng chiên bọc phô mai béo ngậy',
      price: 35000,
      recipeItems: [
        { ingredient: ing('Trứng gà'), quantityRequired: 2 },
        { ingredient: ing('Phô mai'), quantityRequired: 30 },
        { ingredient: ing('Bơ'), quantityRequired: 15 },
      ],
    },
    {
      name: 'Bò Sốt Cà Chua',
      description: 'Thịt bò hầm sốt cà chua đậm đà',
      price: 85000,
      recipeItems: [
        { ingredient: ing('Thịt bò'), quantityRequired: 200 },
        { ingredient: ing('Sốt cà chua'), quantityRequired: 150 },
        { ingredient: ing('Hành tây'), quantityRequired: 60 },
        { ingredient: ing('Tỏi'), quantityRequired: 15 },
        { ingredient: ing('Dầu ăn'), quantityRequired: 20 },
      ],
    },
    {
      name: 'Gà Nướng Mật Ong',
      description: 'Gà nướng mật ong thơm lừng',
      price: 80000,
      recipeItems: [
        { ingredient: ing('Thịt gà'), quantityRequired: 250 },
        { ingredient: ing('Tỏi'), quantityRequired: 15 },
        { ingredient: ing('Gừng'), quantityRequired: 10 },
        { ingredient: ing('Nước mắm'), quantityRequired: 25 },
        { ingredient: ing('Dầu ăn'), quantityRequired: 20 },
      ],
    },
    {
      name: 'Tôm Chiên Bơ',
      description: 'Tôm chiên bơ tỏi giòn thơm',
      price: 95000,
      recipeItems: [
        { ingredient: ing('Tôm'), quantityRequired: 200 },
        { ingredient: ing('Bơ'), quantityRequired: 30 },
        { ingredient: ing('Tỏi'), quantityRequired: 15 },
        { ingredient: ing('Hành lá'), quantityRequired: 10 },
      ],
    },
    {
      name: 'Cơm Gà Hành Gừng',
      description: 'Cơm gà kiểu Hải Nam hành gừng',
      price: 65000,
      recipeItems: [
        { ingredient: ing('Cơm trắng'), quantityRequired: 200 },
        { ingredient: ing('Thịt gà'), quantityRequired: 180 },
        { ingredient: ing('Gừng'), quantityRequired: 20 },
        { ingredient: ing('Hành lá'), quantityRequired: 15 },
        { ingredient: ing('Nước mắm'), quantityRequired: 20 },
      ],
    },
    {
      name: 'Mì Xào Bò',
      description: 'Mì xào bò sốt dầu hào đậm vị',
      price: 80000,
      recipeItems: [
        { ingredient: ing('Mì ý'), quantityRequired: 200 },
        { ingredient: ing('Thịt bò'), quantityRequired: 150 },
        { ingredient: ing('Hành tây'), quantityRequired: 50 },
        { ingredient: ing('Tỏi'), quantityRequired: 10 },
        { ingredient: ing('Dầu ăn'), quantityRequired: 25 },
      ],
    },
    {
      name: 'Phở Bò Tái',
      description: 'Phở bò tái thơm ngon nước dùng xương',
      price: 70000,
      recipeItems: [
        { ingredient: ing('Bánh phở'), quantityRequired: 200 },
        { ingredient: ing('Thịt bò'), quantityRequired: 120 },
        { ingredient: ing('Hành lá'), quantityRequired: 20 },
        { ingredient: ing('Gừng'), quantityRequired: 15 },
        { ingredient: ing('Nước mắm'), quantityRequired: 20 },
      ],
    },
    {
      name: 'Heo Kho Gừng',
      description: 'Thịt heo kho gừng đậm đà ăn với cơm',
      price: 55000,
      recipeItems: [
        { ingredient: ing('Thịt heo'), quantityRequired: 200 },
        { ingredient: ing('Gừng'), quantityRequired: 20 },
        { ingredient: ing('Nước mắm'), quantityRequired: 25 },
        { ingredient: ing('Tỏi'), quantityRequired: 10 },
        { ingredient: ing('Dầu ăn'), quantityRequired: 15 },
      ],
    },
  ];

  for (const dishData of dishesData) {
    const dish = dishRepo.create({
      name: dishData.name,
      description: dishData.description,
      price: dishData.price,
    });
    const savedDish = await dishRepo.save(dish);

    const recipeRepo = AppDataSource.getRepository(RecipeItem);
    const recipeItems = dishData.recipeItems.map((item) =>
      recipeRepo.create({
        dish: savedDish,
        ingredient: item.ingredient,
        quantityRequired: item.quantityRequired,
      })
    );

    await AppDataSource.getRepository(RecipeItem).save(recipeItems);
    console.log(`Tạo món ăn: ${savedDish.name}`);
  }

  console.log('Chạy data thành công');
  await AppDataSource.destroy();
}

seed().catch((err) => {
  console.error('chạy data không thành công', err);
  process.exit(1);
});