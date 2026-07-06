// === CONTROLADORES DE CATEGORÍAS ===

// 1. Crear una nueva categoría
export const createCategory = (req, res) => {
  const { title } = req.body;
  
  res.json({ 
    message: `Categoria creada ${title}` 
  });
};

// 2. Obtener todas las categorías
export const getCategories = (req, res) => {
  res.json({
    message: "Listado de Categorias"
  });
};

// 3. Obtener una categoría por ID
export const getCategoryById = (req, res) => {
  const { id } = req.params;
  
  res.status(201).json({
    message: `Categoría con ID ${id}`,
  });
};

// 4. Actualizar una categoría existente
export const updateCategory = (req, res) => {
  const { id } = req.params;

  // Ejemplo para una sola categoría
  if (id != 1) {
    return res.status(404).json({
      error: "Categoria no Encontrada"
    });
  }

  const { title } = req.body;

  if (!title) {
    return res.status(422).json({ 
      error: "El title es Requerido" 
    });
  }

  res.json({ 
    message: `Se actualizo el ${title} del ID ${id}` 
  });
};

// 5. Eliminar una categoría
export const deleteCategory = (req, res) => {
  const { id } = req.params;

  if (id != 1) {
    return res.status(404).json({ 
      error: "Categoria no Encontrada" 
    });
  }

  res.json({ 
    message: `Categoria ID ${id} borrada` 
  });
};