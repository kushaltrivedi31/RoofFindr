let url2=url;
let compare= document.getElementById("c");
let price=[];
let sq=[];
let bedrooms=[];
let bathrooms=[];
let days=[];
let school=[];
let year=[];
let img1 = document.getElementById("pic1");
let img2= document.getElementById("pic2");
let availability=[];
compare.onclick= function(){
    get();
}




async function get(){
try {
    document.getElementById("grid").style.visibility = "visible";


    //User input link
    let house1 = String(document.getElementById("url").value);
    let house2 = String(document.getElementById("url2").value);
    url+=house1;
    console.log(url);
    url2+=house2;
   


    const response = await fetch(url, options);
    const response2=await fetch(url2, options);
    const result = await response.json();
    const result2 = await response2.json();
    img1.src = result.propertyDetails.originalPhotos[0].mixedSources.jpeg[0].url;
    img2.src = result2.propertyDetails.originalPhotos[0].mixedSources.jpeg[0].url;
    img1.style.visibility="visible";
    img2.style.visibility="visible";


   
    console.log(result);
    price[0]=result.propertyDetails.price;
    price[1]=result2.propertyDetails.price;
   
   
    sq[0]=result.propertyDetails.livingAreaValue;
    sq[1]=result2.propertyDetails.livingAreaValue;
bathrooms[0]=result.propertyDetails.bathrooms;
    bathrooms[1]=result2.propertyDetails.bathrooms;
   
    bedrooms[0]=result.propertyDetails.bedrooms;
    bedrooms[1]=result2.propertyDetails.bedrooms;
   
   
    school[0]=result.propertyDetails.schools[0].name+": "+ result.propertyDetails.schools[0].rating;
   
    school[1]=result2.propertyDetails.schools[0].name+": "+ result2.propertyDetails.schools[0].rating;
   
   


   
    availability[0]=result.propertyDetails.homeStatus;
    availability[1]=result2.propertyDetails.homeStatus;


    year[0]=result.propertyDetails.yearBuilt;
    year[1]=result2.propertyDetails.yearBuilt;
   
   
   
   
    console.log(price[0]);
    a= document.getElementById("price1");
    a.textContent="$"+price[0].toLocaleString('en-US');
    b=document.getElementById("price");
    b.textContent="Price";
    c=document.getElementById("price2");
    c.textContent="$"+price[1].toLocaleString('en-US');
    d=document.getElementById("sqft1");d.textContent=sq[0].toLocaleString('en-US');
    e=document.getElementById("sqft");e.textContent="Square Feet(sqft)"
    f=document.getElementById("sqft2");f.textContent=sq[1].toLocaleString('en-US');
g=document.getElementById("beds1");g.textContent=bedrooms[0];
    h=document.getElementById("beds");h.textContent="Bedrooms"
    i=document.getElementById("beds2");i.textContent=bedrooms[1];
    j=document.getElementById("baths1");j.textContent=bathrooms[0];
    k=document.getElementById("baths");k.textContent="Bathrooms";
    l=document.getElementById("baths2");l.textContent=bathrooms[1];
    m=document.getElementById("schools1");m.textContent=school[0];
    n=document.getElementById("schools");n.textContent="Nearest School In Area: Rating";
    o=document.getElementById("schools2");o.textContent=school[1];
    p=document.getElementById("availability1");p.textContent=availability[0];
    q=document.getElementById("availability");q.textContent="Availability";
    r=document.getElementById("availability2");r.textContent=availability[1];
    s=document.getElementById("year1");s.textContent=year[0];
    t=document.getElementById("year");t.textContent="Year Built";
    u=document.getElementById("year2");u.textContent=year[1];
   
    let elements=[a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u];
    for(let i=0; i<elements.length;i++){
        if(elements[i].textContent.includes("undefined")){
            elements[i].textContent="Information unavailable";
        }
        if(elements[i].textContent=="FOR_SALE"){
            elements[i].textContent="On Sale"
        }
        if(elements[i].textContent=="OTHER"){
            elements[i].textContent="Off Sale"
        }
        if(elements[i].textContent==""){
            elements[i].textContent="N/A";
        }
    }


   
   


} catch (error) {
console.error(error);
}
}
