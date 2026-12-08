// Menú de Sangu Moreno, pasado de sus listas de precios de Instagram (diciembre 2026).
// Cada categoría tiene grupos; cada grupo comparte precio. "unit" aclara la unidad cuando la lista la indica.
window.SANGU_MENU = [
  {
    id: 'cocido', name: 'Triples de jamón cocido', short: 'Jamón cocido', kind: 'miga',
    groups: [
      { label: 'Clásicos', price: 16000, items: [
        'Jamón cocido y queso', 'Jamón cocido y tomate', 'Jamón cocido y huevo',
        'Jamón cocido y lechuga', 'Jamón cocido y atún', 'Salame y queso'
      ] },
      { label: 'Especiales', price: 20000, items: [
        'Jamón cocido, morrón y huevo', 'Jamón cocido, aceitunas y huevo', 'Jamón cocido y pollo',
        'Jamón cocido y ananá', 'Jamón cocido, palmitos y salsa golf', 'Jamón cocido, roquefort y nueces',
        'Jamón cocido, zanahoria y huevo', 'Jamón cocido, tomate y huevo',
        'Jamón cocido, atún, tomate y huevo', 'Jamón cocido primavera'
      ] }
    ]
  },
  {
    id: 'crudo', name: 'Triples de jamón crudo', short: 'Jamón crudo', kind: 'miga',
    groups: [
      { label: 'Clásicos', price: 24000, items: [
        'Jamón crudo y queso', 'Jamón crudo y tomate', 'Jamón crudo y huevo',
        'Jamón crudo y lechuga', 'Jamón crudo y atún', 'Jamón crudo, rúcula y cherry'
      ] },
      { label: 'Especiales', price: 28000, items: [
        'Jamón crudo, morrón y huevo', 'Jamón crudo, aceitunas y huevo', 'Jamón crudo y pollo',
        'Jamón crudo y ananá', 'Jamón crudo y palmitos', 'Jamón crudo, roquefort y nueces',
        'Jamón crudo, zanahoria y huevo', 'Jamón crudo, tomate y huevo', 'Jamón crudo primavera',
        'Jamón crudo, atún y huevo'
      ] }
    ]
  },
  {
    id: 'veggie', name: 'Triples vegetarianos', short: 'Vegetarianos', kind: 'miga',
    groups: [
      { label: 'Vegetarianos', price: 20000, items: [
        'Queso, palmito y salsa golf', 'Queso y berenjenas', 'Queso y waldorf (manzana y apio)',
        'Queso, rúcula y cherry', 'Queso, zanahoria y huevo', 'Queso, remolacha, pepino y huevo',
        'Queso, lechuga, tomate y huevo'
      ] }
    ]
  },
  {
    id: 'especiales', name: 'Sándwiches de miga especiales', short: 'Especiales', kind: 'miga',
    groups: [
      { label: 'Especiales', items: [
        { name: 'Mortadela con pistacho', price: 2000, unit: 'c/u' },
        { name: 'Jamón crudo en masa madre', price: 15000 },
        { name: 'Tostado de cheddar y lomito ahumado', price: 15000 }
      ] }
    ]
  },
  {
    id: 'calientes', name: 'Sanguches calientes', short: 'Calientes', kind: 'caliente',
    groups: [
      { label: 'Calientes', items: [
        { name: 'Lomo', price: 18000 }, { name: 'Barroluco', price: 18000 },
        { name: 'Chacarero', price: 20000 }, { name: 'Hamburguesa con papas', price: 15000 }
      ] }
    ]
  },
  {
    id: 'pizzas', name: 'Pizzas', short: 'Pizzas', kind: 'pizza',
    groups: [
      { label: 'Pizzas', items: [
        { name: 'Muzzarella', price: 11000 }, { name: 'Fugazzeta', price: 11000 },
        { name: 'Especial', price: 13000 }, { name: 'Calabresa', price: 13000 },
        { name: 'Napolitana', price: 13000 }, { name: 'Cuatro quesos', price: 15000 }
      ] }
    ]
  },
  {
    id: 'empanadas', name: 'Empanadas', short: 'Empanadas', kind: 'empanada',
    groups: [
      { label: 'Empanadas', price: 15000, items: ['Jamón y queso', 'Carne', 'Pollo', 'Queso y cebolla', 'Roquefort'] }
    ]
  },
  {
    id: 'tartas', name: 'Tartas', short: 'Tartas', kind: 'tarta',
    groups: [
      { label: 'Tartas', items: [
        { name: 'Jamón y queso', price: 11000 }, { name: 'Zapallito', price: 11000 },
        { name: 'Acelga', price: 11000 }, { name: 'Gallega', price: 11000 },
        { name: 'Choclo', price: 11000 }, { name: 'Pollo', price: 16000 }
      ] }
    ]
  },
  {
    id: 'ensaladas', name: 'Ensaladas', short: 'Ensaladas', kind: 'ensalada',
    groups: [
      { label: 'Ensaladas', price: 9000, items: [
        { name: 'César', desc: 'Mix de verdes, pollo, croutones y queso' },
        { name: 'Primavera', desc: 'Mix de verdes, jamón crudo, cherrys y queso' },
        { name: 'Proteica', desc: 'Lechuga, zanahoria, pollo, queso, garbanzos, huevo, cherry y croutones' }
      ] }
    ]
  },
  {
    id: 'papas', name: 'Papas', short: 'Papas', kind: 'papas',
    groups: [
      { label: 'Papas', items: [ { name: 'Papas fritas', price: 8000 }, { name: 'Papas con cheddar', price: 12000 } ] }
    ]
  },
  {
    id: 'copetin', name: 'Nuestras especialidades', short: 'Copetín', kind: 'copetin',
    groups: [
      { label: 'Para picar', items: [
        { name: 'Arabitos', price: 2000, unit: 'c/u' }, { name: 'Chips', price: 2000, unit: 'c/u' },
        { name: 'Chips de crudo', price: 2000, unit: 'c/u' }, { name: 'Pecetos', price: 2500, unit: 'c/u' }
      ] }
    ]
  }
];
