import todo from "../models/todo.js"

export const reterive = async (req, res) => {                       //hello this is one function 
    try{
        const todos = await todo.find().populate("createdBy","username")
        res.status(200).json({ message: "Todos", todos: todos })
    } catch (error) {
        console.log(error.message);
        res.status(500).json({ error: error.message })
    }
}

export const create = async (req, res) => {
    try {
        const { title, description } = req.body
  
       
const newTodo = await todo.create({ title,description,createdBy:req.user.id});

res.status(201).json({ message: "Todo Stored...",todo: newTodo});

    } catch (error) {

        console.log(error.message);
        res.status(500).json({ error: error.message })
    }
}

export const updation = async (req, res) => {                       //hello this is one function 
  try{
    const { id } = req.params;
    const { title, description } = req.body;
   const todos =  await todo.findByIdAndUpdate(id, { title, description },{new: true});
    res.status(201).json({ message: "Todo Updated...",todos });   
  }catch (error) {

        console.log(error.message);
        res.status(500).json({ error: error.message })
    }
}

export const deletion = async (req, res) => {                       //hello this is one function 
    try{
         const { id } = req.params;
         const todos =  await todo.findByIdAndDelete(id);

        res.status(200).json({ message: "todos deleted..." })

    }catch (error) {

        console.log(error.message);
        res.status(500).json({ error: error.message })

    }
}