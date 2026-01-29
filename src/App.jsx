// import React from "react";
// import Header from "./assets/Component/Todo/Header";
// import TodoItem from "./assets/Component/Todo/TodoItem";
// import TodoButton from "./assets/Component/Todo/TodoButton";
// import CounterComponent from "./assets/Component/Todo/CounterComponent";
// import Counter from "./assets/PracticeFile/Counter";
// import Props from "./assets/PracticeFile/Props";
// import UseEffect from "./assets/Component/Todo/UseEffect/UseEffect";
// import AppComponent from "./assets/Component/Todo/UseEffect/AppComponent";
// import TimerWatch from "./assets/Component/Todo/UseEffect/TimerWatch";
// import StopWatch from "./assets/PracticeFile/StopWatch";
// import BoardGame from "./assets/TicTacToigame/BoardGame";
// import { getPost } from "./assets/ApiJason/Index";
// import Api from "./assets/ApiJason/Api";
// import PostCard from "./assets/ApiJason/PostCard";
// import ApiJson from "./assets/PracticeFile/JsonPlaceholder/ApiJson";
// import GetUser from "./assets/ApiJason/RandomUser/GetUser";
// import Counter2 from "./assets/PracticeFile/Counter2";
// import StopWatch2 from "./assets/PracticeFile/StopWatch2";
// import UserApi from "./assets/PracticeFile/JsonApi/UserApi";
// import ContextCounter from "./assets/ContextApi/ContextCounter";
// import Item from "./assets/Cart/Item";
// import Cart from "./assets/Cart/Cart";
// import CounterItem from "./CounterContext/CounterItem";
// import CounterBill from "./CounterContext/CounterBill";
// import UseReducer from "./UseReducerHook/UseReducer";
// import UseReducerHook from "./UseReducerHook/UseReducer";
// import ReducerHook from "./UseReducerHook/ReducerHook";
// import ReducerCounter from "./assets/PracticeFile/UseReducerHook/ReducerCounter";
// import CartItems from "./Components/CartItems";

// import Products from "./Components/Products";
// import BillPage from "./Redux/Toolkit/BillPage";
// import { BrowserRouter, Route, Routes } from "react-router-dom";
// import Navbar from "./Components/Silices/Navbar";

// const name = 'fahad'
// const x= 10 + 30

// const ImgUrl = "src/imran-khan-8430113_1280.jpg";
// const element = <img src={ImgUrl} alt="" />;

// const ImgLink =
//   "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQcR5U16C8yXgBpl7-Bc7Itjx3_LRl425zINA&s";

// const link = <img src={ImgLink} alt="" />;

// const VideoURL = "https://youtu.be/lFeYU31TnQ8";

// const VideoLink = <a href={VideoURL}>Click me</a>;

// const App = () => {
//   return (
//     <div>
//       <h1>Hello, {name}</h1>
//       <h2>answer is {x }</h2>
//       {element}
//       {link}
      
//       {VideoLink}
//       <Counter/>
//       <Props text= "Books Name"/>
//       <Props text= "Math"/>
//       <Props text= "Urdu"/>
//       <Props text= "Islamiyat"/>
//       <Props text= "Eng"/>
//       <CounterComponent/>
//       <Header title="Todie App" />
//       <TodoItem text="Eat"/>
//       <TodoItem completed={true} text="code"/>
//       <TodoItem text="play"/>
//       <TodoItem text="Study "/>
//       <TodoItem completed={false} text="sleep"/>
//       <TodoButton/>
//       <UseEffect/>
//      <AppComponent/>
//       <TimerWatch/>
//       <StopWatch/>
//       <BoardGame/>
//       <Api/>
//      <PostCard/>
//       <ApiJson/>
//       <GetUser/>
//       <Counter2/>
//       <StopWatch2/>
//       <UserApi/>
//       <ContextCounter/>
//       <div className="min-h-screen bg-gray-100 p-6">
//       Items Section
//       <div className="flex flex-wrap gap-6 justify-center mb-10">
//         <Item name="MacBook" price={100000} />
//         <Item name="IPhone 17Pro" price={50000} />
//         <Item name="Hp Laptop" price={5000} />
//         <Item name="PenDrive" price={3000} />
//       </div>
//       Cart Section
//       <Cart />
//       </div>
//       <CounterItem name="MacBook" price={10000}/>
//     <CounterItem name="Mobile Phone" price={5000}/>
//     <CounterItem name="Laptop" price={60000}/>
//     <CounterItem name="PenDrive" price={4000}/>

//     <CounterBill/>
//       <div className="min-h-screen bg-gray-100 p-8">
//         <div className="flex flex-wrap gap-6 justify-center">
//           <CounterItem name="MacBook" price={10000} />
//           <CounterItem name="Mobile Phone" price={5000} />
//           <CounterItem name="Laptop" price={60000} />
//           <CounterItem name="PenDrive" price={4000} />
//           <CounterItem name="Gaming Mouse" price={8000} />
//           <CounterItem name="AirPods Pro" price={45000} />
//           <CounterItem name="iPhone 15 Pro" price={180000} />
//           <CounterItem name="MacBook Pro" price={120000} />
//         </div>

//         <div className="mt-10">
//           <CounterBill />
//         </div>
//       </div>
      


//       <UseReducer/>
//       <UseReducerHook/>
//       <ReducerHook/>
//       <ReducerCounter/>

//       <CartItems />
//       <Products/>

//       <BrowserRouter>
//       <Navbar/>
//       <Routes>

        
//       <Route path="/items" element={<CartItems/>}/>
//       </Routes>
      
//       </BrowserRouter>


      

//     </div>

//   );
// };

// export default App;




import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Silices/Navbar";
import BillPage from "./Components/Silices/BillPage";
import EProductsPage from "./Components/Silices/ProductsPage";
import JsonPostData from "./Components/Redux/JsonPostData";


const App = () => {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/BillPage" element={<BillPage/>}/>
        <Route path="/products" element={<EProductsPage/>}/>
        {/* <Route path="/post" element={<JsonPostData/>}/> */}

      </Routes>
    </BrowserRouter>
  );
};

export default App;
