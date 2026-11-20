test> use studentDB
switched to db studentDB
studentDB> db.students.insertMany([
|   { name: "Aman", age: 19, course: "CSE" },
|   { name: "Rahul", age: 21, course: "IT" },
|   { name: "Priya", age: 22, course: "CSE" },
|   { name: "Rohit", age: 20, course: "ECE" },
|   { name: "Sneha", age: 23, course: "CSE" }
| ])
{
  acknowledged: true,
  insertedIds: {
    '0': ObjectId('6b002565dd361f8c6f740294'),
    '1': ObjectId('6b002565dd361f8c6f740295'),
    '2': ObjectId('6b002565dd361f8c6f740296'),
    '3': ObjectId('6b002565dd361f8c6f740297'),
    '4': ObjectId('6b002565dd361f8c6f740298')
  }
}
studentDB> db.students.find({ age: { $gt: 20 } })
[
  {
    _id: ObjectId('6b002565dd361f8c6f740295'),
    name: 'Rahul',
    age: 21,
    course: 'IT'
  },
  {
    _id: ObjectId('6b002565dd361f8c6f740296'),
    name: 'Priya',
    age: 22,
    course: 'CSE'
  },
  {
    _id: ObjectId('6b002565dd361f8c6f740298'),
    name: 'Sneha',
    age: 23,
    course: 'CSE'
  }
]
studentDB> db.students.updateOne(
|   { name: "Rahul" },
|   { $set: { age: 24 } }
| )
{
  acknowledged: true,
  insertedId: null,
  matchedCount: 1,
  modifiedCount: 1,
  upsertedCount: 0
}
studentDB> db.students.deleteOne({ name: "Aman" })
{ acknowledged: true, deletedCount: 1 }
studentDB> 
