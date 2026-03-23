const menu=require("../model/menuModel")

exports.addMenuController=async(req,res)=>{
     console.log(`inside controller`);
    const { name,desc,price } = req.body;
    const image = req.file ? req.file.filename : "";
    console.log(req.file);
    

    console.log(name,desc,image,price);


    try {
        const existingMenu = await menu.findOne({ name })
        if (existingMenu) {
            res.status(406).json(`Menu already added`)

        } else {
            const newMenu = new menu({
             name,desc,image,price
            })
            await newMenu.save()
            res.status(200).json(newMenu)
        }
    } catch (error) {
        res.status(500).json(error)
    }
}

exports.getMenuController=async(req,res)=>{
    try {
        const getMenu=await menu.find()
        res.status(200).json(getMenu)
    } catch (error) {
        res.status(500).json(error)
    }
}