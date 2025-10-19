'use client'
import { news, timeFormat } from "@/utils/data";
import "./globals.scss";
import styles from "./landing.module.scss";
import { useGetMarketNewsQuery } from "@/store/services/marketNewsApi";
import Image from "next/image";

export default function Home() {

  const { data, isLoading } = useGetMarketNewsQuery();
 

  return (
    <main className={styles.container}>
      <h1 className={styles.heading}>News</h1>
      <div className={styles.newsContainer}>

        {data && data.length > 0 ?
          isLoading ? <h4>Loading...</h4> :
            data.map((item) => (
              <div key={item.id}>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.row}
                >
                  <div className={styles.imagewrapper}>
                    <Image src={item.image} alt="news-image" fill style={{ objectFit: 'cover' }}/>
                  </div>
                  <div className={styles.contentSection}>
                    <div className={styles.titleRow}>
                      <p>{item.source}</p>
                      <small>{timeFormat(item.datetime)}</small>
                    </div>
                    <h4>{item.headline}</h4>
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
