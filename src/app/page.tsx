'use client'
import { news } from "@/utils/data";
import "./globals.scss";
import styles from "./landing.module.scss";
import { useGetCompanyNewsQuery } from "@/store/services/marketNewsApi";
import { useEffect } from "react";
import Image from "next/image";

export default function Home() {

  const { data, isLoading } = useGetCompanyNewsQuery();
  // console.log("data", data);

  return (
    <main className={styles.container}>
      <h1 className={styles.heading}>News</h1>
      <div className={styles.newsContainer}>

        {data?.data && data?.data.length > 0 ?
          isLoading ? <h4>Loading...</h4> :
            data?.data.map((item) => (
              <div key={item.id}>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.row}
                >
                  <div className={styles.imagewrapper}>
                    <Image src={item.image} alt="news-image" width={100} height={100} style={{ objectFit: 'cover' }}/>
                  </div>
                  <div className={styles.contentSection}>
                    <div className={styles.titleRow}>
                      <p>{item.headline}</p>
                      <small>{item.datetime}</small>
                    </div>
                    <h4>{item.summary}</h4>
                  </div>
                </a>
              </div>
            ))
          : <h4>Something went wrong. Please try again later.</h4>
          }
      </div>
    </main>
  );
}
