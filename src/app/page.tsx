
"use client";

import { useState, useEffect } from "react";
import axios from "axios";

export default function Home() {
  const [randomString, setRandomString] = useState<string>("");
  const [letterCount, setLetterCount] = useState<{ [key: string]: number }>({});
  const [loading, setLoading] = useState<boolean>(true);
     
  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const response = await axios.get("/api/randomic-string");
      
      // Ambil data dari api
      let text = "";
      if (typeof response.data === 'string') {
        text = response.data;
      } else if (Array.isArray(response.data)) {
        text = response.data[0];
      } else {
        text = Object.values(response.data)[0] as string;
      }
      
      // Bersihkan dan pastikan ada data
      text = text.toString().trim();
      if (!text) return;
      
      // kalkulasi setiap huruf nya disini 
      const counts: { [key: string]: number } = {};
      text.toUpperCase().split("").forEach(char => {
        if (char.match(/[A-Z]/)) {
          counts[char] = (counts[char] || 0) + 1;
        }
      });
      
      //hasi nya ini
      console.log("String:", text);
      console.log("Counts:", counts);
      
      setRandomString(text.toUpperCase());
      setLetterCount(counts);



    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };
  

  const renderLetterCount = () => {
    return Object.entries(letterCount)
      .sort()
      .map(([letter, count]) => `${letter} = ${count}`)
      .join(" ");
  };

  if (loading) {
    return (
      <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      
      <p><strong>Random string generate:</strong> {randomString}</p>
      <p><strong>Huruf dan jumlahnya:</strong> {renderLetterCount()}</p>
    </div>
  );
  
}



