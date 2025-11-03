import RestaurantCard from "./RestaurantCard";
import { useState ,useEffect} from "react";
import reslist from  "..//utils//mockData";
import Shimmer from "./shimmer";




const Body = () => {
    
  const [listOfRestaurant,setListOfRestaurant] = useState([]);
  const [filteredRestaurant, setFilteredRestaurant] = useState([]);

  const [searchText,setsearchText]= useState("");

   useEffect(()=>{
    fetchData();
  },[]);

  const fetchData = async () => {
    const data = await fetch("https://corsproxy.io/?url=https://www.swiggy.com/dapi/restaurants/list/v5?lat=30.3529466&lng=76.36472189999999&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING");

 
    const json = await data.json();
    setListOfRestaurant(json?.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle?.restaurants);
    setFilteredRestaurant(json?.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle?.restaurants);
};
  
if (listOfRestaurant.length === 0) {
 return <Shimmer/>;
}
  

  //local state variable -  super powerful variable
//  const [listOfRestaurant,setListOfRestaurant] = useState([
//    {
//        data: {
//         id: "255655",
//          name: "Cake & Cream",
//          cloudinaryImageId: "ac57cc371e73f96f812613f58457aca3",
//          costForTwo: 200 ,
//         cuisines: ["Bakery", "Hot-dog", "pastery", "Cake", "Thick- shake"],
//         deliveryTime:36,
//         avgRating: 4.3,
        
//       },
//     },
//     {
//       data: {
//         id: "350363",
//         name: "Haldiram's Sweets and Namkeen",
//         cloudinaryImageId: "25c3a7d394d6c5556b134385f7d665b0",
//         avgRating: 4.6,
//         cuisines: [
//           "North Indian",
//           "South Indian",
//           "Chinese",
//           "Pizzas",
//           "Fast Food",
//         ],
//         deliveryTime:36,
//         costForTwo: 200 ,
//       },
//     },
//     {
//       data: {
//         id: "154891",
//         name: "Rasraj Restaurant",
//         cloudinaryImageId: "egbr63ulc8h1zgliivd8",
//         costForTwo: 250,
//         cuisines: [
//           "North Indian",
//           "South Indian",
//           "Street Food",
//           "Chinese",
//           "Pizzas",
//           "Fast Food",
//         ],
//         deliveryTime:36,
//         avgRating: 4.2,
//       },
//     },
//     {
//       data: {
//         id: "745961",
//         name: "Balaji Restaurant",
//         cloudinaryImageId: "b8672fe52944c3599ea324d99d608300",
//         costForTwo: 149,
//         cuisines: ["South Indian", "North Indian"],
//         avgRating: 4.8,
//         deliveryTime:36,
//       },
//     },
//     {
//       data: {
//         id: "798745",
//         name: "Friends Restaurant",
//         cloudinaryImageId: "b14cd9fc40129fcfb97aa7e621719d07",
//         costForTwo:150,
//         cuisines: ["North Indian", "Chinese", "Biryani", "Tandoor", "Kebabs"],
//         avgRating: 4.2,
//         deliveryTime:36,
//       },
//     },
//     {
//       data: {
//         id: "314737",
//         name: "RASOI the KITCHEN",
//         cloudinaryImageId: "yjymo9nhyn7rhvafsrd3",
//         costForTwo: 200,
//         cuisines: ["North Indian", "Maharashtrian", "Chinese", "Thalis"],
//         avgRating: 3.9,
//         deliveryTime:36,
//       },
//     },
//     {
//       data: {
//         id: "201454",
//         name: "Morsels restaurants",
//         cloudinaryImageId: "aafe71251ef5328784652dc838cd91f3",
//         costForTwo:300,
//         cuisines: ["North Indian", "South Indian"],
//         avgRating: 3.2,
//         deliveryTime:36,
//       },
//     },
//     {
//       data: {
//         id: "266124",
//         name: "Trimurti Restaurant",
//         cloudinaryImageId: "8135c0066b06e2925c66930be4e9ffb5",
//         costForTwo:150,
//         cuisines: ["Desserts"],
//         avgRating: 3.9,
//         deliveryTime:36,
//       },
//     },
//     {
//       data: {
//         id: "509254",
//         name: "Saha Restaurant",
//         cloudinaryImageId: "z1ez4uc9idul2uj2v87g",
//         costForTwo: 300,
//         cuisines: ["North Indian", "Biryani", "Thalis", "Beverages"],
//         avgRating: 3.7,
//         deliveryTime:36,
//       },
//     },
//   ],
//   );


  //normal variable

  // let listOfRestaurant = [
  //   {
  //     data: {
  //       id: "255655",
  //       name: "Cake & Cream",
  //       cloudinaryImageId: "ac57cc371e73f96f812613f58457aca3",
  //       costForTwo: 200 ,
  //       cuisines: ["Bakery", "Hot-dog", "pastery", "Cake", "Thick- shake"],
  //       deliveryTime:36,
  //       avgRating: 4.3,
        
  //     },
  //   },
  //   {
  //     data: {
  //       id: "350363",
  //       name: "Haldiram's Sweets and Namkeen",
  //       cloudinaryImageId: "25c3a7d394d6c5556b134385f7d665b0",
  //       avgRating: 4.6,
  //       cuisines: [
  //         "North Indian",
  //         "South Indian",
  //         "Chinese",
  //         "Pizzas",
  //         "Fast Food",
  //       ],
  //       deliveryTime:36,
  //       costForTwo: 200 ,
  //     },
  //   },
  //   {
  //     data: {
  //       id: "154891",
  //       name: "Rasraj Restaurant",
  //       cloudinaryImageId: "egbr63ulc8h1zgliivd8",
  //       costForTwo: 250,
  //       cuisines: [
  //         "North Indian",
  //         "South Indian",
  //         "Street Food",
  //         "Chinese",
  //         "Pizzas",
  //         "Fast Food",
  //       ],
  //       deliveryTime:36,
  //       avgRating: 4.2,
  //     },
  //   },
  //   {
  //     data: {
  //       id: "745961",
  //       name: "Balaji Restaurant",
  //       cloudinaryImageId: "b8672fe52944c3599ea324d99d608300",
  //       costForTwo: 149,
  //       cuisines: ["South Indian", "North Indian"],
  //       avgRating: 4.8,
  //       deliveryTime:36,
  //     },
  //   },
  //   {
  //     data: {
  //       id: "798745",
  //       name: "Friends Restaurant",
  //       cloudinaryImageId: "b14cd9fc40129fcfb97aa7e621719d07",
  //       costForTwo:150,
  //       cuisines: ["North Indian", "Chinese", "Biryani", "Tandoor", "Kebabs"],
  //       avgRating: 4.2,
  //       deliveryTime:36,
  //     },
  //   },
  //   {
  //     data: {
  //       id: "314737",
  //       name: "RASOI the KITCHEN",
  //       cloudinaryImageId: "yjymo9nhyn7rhvafsrd3",
  //       costForTwo: 200,
  //       cuisines: ["North Indian", "Maharashtrian", "Chinese", "Thalis"],
  //       avgRating: 3.9,
  //       deliveryTime:36,
  //     },
  //   },
  //   {
  //     data: {
  //       id: "201454",
  //       name: "Morsels restaurants",
  //       cloudinaryImageId: "aafe71251ef5328784652dc838cd91f3",
  //       costForTwo:300,
  //       cuisines: ["North Indian", "South Indian"],
  //       avgRating: 3.2,
  //       deliveryTime:36,
  //     },
  //   },
  //   {
  //     data: {
  //       id: "266124",
  //       name: "Trimurti Restaurant",
  //       cloudinaryImageId: "8135c0066b06e2925c66930be4e9ffb5",
  //       costForTwo:150,
  //       cuisines: ["Desserts"],
  //       avgRating: 3.9,
  //       deliveryTime:36,
  //     },
  //   },
  //   {
  //     data: {
  //       id: "509254",
  //       name: "Saha Restaurant",
  //       cloudinaryImageId: "z1ez4uc9idul2uj2v87g",
  //       costForTwo: 300,
  //       cuisines: ["North Indian", "Biryani", "Thalis", "Beverages"],
  //       avgRating: 3.7,
  //       deliveryTime:36,
  //     },
  //   },
  // ];

  return (
    <div className="body">
      <div className="filter">
         <div className="search">
           <input type="text" className="search-box" value={searchText} 
             onChange={(e)=>{
              setsearchText(e.target.value);
            }} />
           <button className="searchBtn" onClick={() => {
              const filteredRestaurant =listOfRestaurant.filter(
                (res)=>{res.data.name.toLowerCase().includes(searchText.toLowerCase());}
              );

              setFilteredRestaurant(filteredRestaurant);  
           }}>
                    Search
           </button>
         </div>
        <button className="filter-btn" 
        onClick={() => {
          const filteredlist = listOfRestaurant.filter(
            (res) => { return res.data.avgRating>4} 
          );
          setListOfRestaurant(filteredlist);
        }}>Top Rated Restaurant</button>
      </div>
      <div className="res-container">
        {filteredRestaurant.map((restaurant) => (
          <RestaurantCard key={restaurant.info.id} resData={restaurant} />
        ))}
      </div>
    </div>
  );
};

export default Body;