alert("JavaScript is working!");
function countdown() {const christmas=new Date("December 25,2026 10:00:00"). getTime();
                     const now= new Date().getTime();
                                                    
                                                    const distance= christmas-now;
                     const days=Math.floor(distance/(1000*60*60*24));
                     
                     document.getElementaryById("countdown").innerHTML=days+"days until Christmas!";}

countdown();
