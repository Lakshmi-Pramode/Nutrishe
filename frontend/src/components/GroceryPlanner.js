import React, { useState } from 'react';
import { Camera } from 'lucide-react';

const GroceryPlanner = ({ onUploadClick }) => {
  const [items, setItems] = useState([
    { id: 1, name: 'Chicken breast', qty: '1 kg', price: 12, checked: false },
    { id: 2, name: 'Eggs', qty: '1 dozen', price: 4, checked: false },
    { id: 3, name: 'Greek yogurt', qty: '500g', price: 5, checked: false },
    { id: 4, name: 'Salmon fillet', qty: '500g', price: 15, checked: false },
  ]);

  const toggleCheck = (id) => {
    setItems(items.map(item => 
      item.id === id ? { ...item, checked: !item.checked } : item
    ));
  };

  const checkedCount = items.filter(i => i.checked).length;

  return (
    <div className="p-6 pb-24">
      <header className="mb-6 flex justify-between items-start">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Grocery Planner</h1>
          <p className="text-gray-400 text-sm">Your shopping list based on weekly meal plan</p>
        </div>
        <button 
          onClick={onUploadClick}
          className="bg-pink-100 p-3 rounded-full text-pink-500 shadow-sm active:scale-95 transition-transform"
        >
          <Camera size={24} />
        </button>
      </header>

      {/* Budget Summary Card */}
      <div className="bg-white rounded-[2.5rem] p-8 shadow-sm mb-8">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-pink-400 text-lg font-bold">$</span>
          <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">Estimated Total Cost</p>
        </div>
        <h2 className="text-4xl font-bold text-gray-800 mb-4">$117 <span className="text-sm font-normal text-gray-400">for this week</span></h2>
        
        <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
          <div 
            className="bg-pink-400 h-full transition-all duration-500" 
            style={{ width: `${(checkedCount / items.length) * 100}%` }}
          ></div>
        </div>
        <p className="text-right text-[10px] font-bold text-gray-400 mt-2 uppercase tracking-widest">
          Items checked: {checkedCount} / {items.length}
        </p>
      </div>

      {/* Protein Section */}
      <div className="bg-white rounded-[2rem] p-6 shadow-sm">
        <div className="flex justify-between items-center mb-6">
          <h3 className="font-bold text-gray-700">Protein</h3>
          <span className="text-gray-300 text-sm font-bold">$39</span>
        </div>

        <div className="space-y-4">
          {items.map((item) => (
            <div 
              key={item.id} 
              onClick={() => toggleCheck(item.id)}
              className="flex items-center justify-between cursor-pointer group"
            >
              <div className="flex items-center gap-4">
                <div className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-colors ${item.checked ? 'bg-pink-400 border-pink-400' : 'border-pink-50 bg-gray-50'}`}>
                  {item.checked && <div className="w-2 h-2 bg-white rounded-full"></div>}
                </div>
                <div>
                  <p className={`text-sm font-bold transition-all ${item.checked ? 'text-gray-300 line-through' : 'text-gray-700'}`}>
                    {item.name}
                  </p>
                  <p className="text-[10px] text-gray-400 font-bold">{item.qty}</p>
                </div>
              </div>
              <p className={`text-sm font-bold ${item.checked ? 'text-gray-300' : 'text-gray-700'}`}>${item.price}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default GroceryPlanner;