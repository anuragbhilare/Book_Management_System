import React, { useEffect, useState } from 'react';
import {
  ArrowLeft, Save, Trash2, Calendar,
  User, DollarSign, AlignLeft, Book,
  Image as ImageIcon, RefreshCw
} from 'lucide-react';
import { bookBaseURL } from '../../AxiosInstance';

const Addbook = () => {
  const[bookform,setBookForm]=useState({
        BookTitle:"",
        BookAuthor:"",
        Price:"",
        PublishDate:"",
        Description:""
    })

    function handleChange(e){

      const {name,value}=e.target;

      setBookForm((prev)=>({
        ...prev,
        [name]:value
      }))

      console.log(bookform.BookTitle);
      console.log(bookform.BookAuthor);
      console.log(bookform.Price);
    }

    async function handleSubmit(e) {
      try{
        e.preventDefault();
      const {data}=await bookBaseURL.post("/addbooks",bookform);
      if(data){
        alert("Data added successfully")
        getBookList();
      }
      }catch(err){
        alert(err);
      }
    }

    //get booklist
      const [booklist,setBooklist]=useState([]);

      async function getBookList(){
        try{
          const {data}=await bookBaseURL.get("/viewlist")
          console.log(data?.booklist);

          setBooklist(data?.booklist || []);
          console.log(booklist);
          
          
        }catch(err){
          console.log(err);
          
        }
      }

      useEffect(() => {
        getBookList();
      }, []);



      //delete book
      async function handleDelete(id){
        try{
          const data = await bookBaseURL.delete("/deletebook",{
            data:{id:id}
          })

          if(data){
            alert("Data deleted successfully")
            getBookList();
          }
        }catch(err){
          alert(err);
        }
      }


  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col md:flex-row">
     
      {/* Sidebar: Quick Selection / Delete Action */}
      <aside className="w-full md:w-80 bg-white border-r border-slate-200 p-6 flex flex-col">
       <a href="/"> <div className="flex items-center gap-2 mb-8 text-indigo-600 font-bold">
          <ArrowLeft size={20} className="cursor-pointer hover:-translate-x-1 transition-transform" />
          <span>Back to Dashboard</span>
        </div>
        </a>

        <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">Manage Collection</h3>
       
        {/* Mock List for Selection (Update/Delete Context) */}
        <div className="space-y-3 overflow-y-auto h-[60vh] pr-2 custom-scrollbar">
          {booklist.map((item) => (
            <div key={item} className="group p-4 rounded-2xl border border-slate-100 bg-slate-50 hover:bg-white hover:shadow-xl hover:shadow-slate-200/50 transition-all cursor-pointer border-l-4 border-l-transparent hover:border-l-indigo-500">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-bold text-slate-800 text-sm">{item.BookTitle}</h4>
                  <p className="text-xs text-slate-500">{item.BookAuthor}</p>
                </div>
                <button onClick={()=>{handleDelete(item?._id)}} className="text-slate-300 hover:text-red-500 transition-colors">
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-auto pt-6 border-t border-slate-100">
          <button className="w-full flex items-center justify-center gap-2 py-3 border-2 border-dashed border-slate-200 text-slate-500 rounded-xl hover:border-indigo-300 hover:text-indigo-600 transition-all font-medium">
            <RefreshCw size={18} /> Clear Selection
          </button>
        </div>
      </aside>

      {/* Main Form Area */}
      <main className="flex-1 p-6 md:p-12 lg:px-24">
        <header className="mb-10">
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">
            BOOK <span className="text-indigo-600">EDITOR</span>
          </h1>
          <p className="text-slate-500 mt-2 text-lg">Add a new masterpiece or update existing records.</p>
        </header>

        <form className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-white p-8 rounded-4xl shadow-2xl shadow-slate-200/60 border border-slate-100">
         
          {/* Book Name */}
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-bold text-slate-700 ml-1">
              <Book size={16} className="text-indigo-500" /> Book Name
            </label>
            <input
              name='BookTitle'
              value={bookform.BookTitle}
              onChange={handleChange}
              type="text"
              placeholder="e.g. The Midnight Library"
              className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all placeholder:text-slate-300"
            />
          </div>

          {/* Author */}
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-bold text-slate-700 ml-1">
              <User size={16} className="text-indigo-500" /> Book Author
            </label>
            <input
              name='BookAuthor'
              value={bookform.BookAuthor}
              onChange={handleChange}
              type="text"
              placeholder="e.g. Matt Haig"
              className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all placeholder:text-slate-300"
            />
          </div>

          {/* Price */}
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-bold text-slate-700 ml-1">
              <DollarSign size={16} className="text-indigo-500" /> Price (USD)
            </label>
            <input
              name='Price'
              value={bookform.Price}
              onChange={handleChange}
              type="number"
              placeholder="0.00"
              className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all placeholder:text-slate-300"
            />
          </div>

          {/* Publish Date */}
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-bold text-slate-700 ml-1">
              <Calendar size={16} className="text-indigo-500" /> Publish Date
            </label>
            <input
              name='PublishDate'
              value={bookform.PublishDate}
              onChange={handleChange}
              type="date"
              className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all text-slate-600"
            />
          </div>

          {/* Description */}
          <div className="space-y-2 md:col-span-2">
            <label className="flex items-center gap-2 text-sm font-bold text-slate-700 ml-1">
              <AlignLeft size={16} className="text-indigo-500" /> Description
            </label>
            <textarea
              name='Description'
              value={bookform.Description}
              onChange={handleChange}
              rows="4"
              placeholder="Write a short summary of the book..."
              className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all placeholder:text-slate-300 resize-none"
            ></textarea>
          </div>

          {/* Action Buttons */}
          <div className="md:col-span-2 flex flex-col sm:flex-row gap-4 pt-4">
            <button onClick={handleSubmit} className="flex-1 bg-indigo-600 text-white py-4 rounded-2xl font-bold hover:bg-indigo-700 hover:shadow-xl hover:shadow-indigo-200 transition-all flex items-center justify-center gap-2">
              <Save size={20}/> Save Changes
            </button>
            <button className="px-8 py-4 bg-red-50 text-red-600 rounded-2xl font-bold hover:bg-red-100 transition-all flex items-center justify-center gap-2 border border-red-100">
              <Trash2 size={20} /> Update Book
            </button>
          </div>

        </form>

        {/* Footer Note */}
        <p className="mt-8 text-center text-slate-400 text-sm italic">
          Tip: Ensure the ISBN is correct if you plan to sync with global databases.
        </p>
      </main>
    </div>
  );
};

export default Addbook;