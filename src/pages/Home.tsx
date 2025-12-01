import { useState, useEffect } from 'react';
import Navigation from '../components/Navigation';
import HeroSection from '../components/HeroSection';
import TrustIndicators from '../components/TrustIndicators';
import ExamplesSection from '../components/ExamplesSection';
import FeaturesSection from '../components/FeaturesSection';
import HowItWorksSection from '../components/HowItWorksSection';
import TestimonialsSection from '../components/TestimonialsSection';
import FAQSection from '../components/FAQSection';
import CTASection from '../components/CTASection';
import Footer from '../components/Footer';
import { useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { initialPageData, type PageData } from '@/types';
// import axios from 'axios';

export default function Home() {
    const [data, setData] = useState<PageData>(initialPageData); // 初始为 null，而不是 []
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const params = useParams();
    const path = params["*"]; // 捕获 feature/后的所有内容

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await fetch(`http://3.20.200.190:8000/api/feature/${path}`);
                if (!res.ok) throw new Error("Network error");
                const json = await res.json();
                setData(json);

            } catch (err: any) {
                setError(err.message);
            } finally {
                setLoading(false);
                console.log(data)
            }
        };

        fetchData();
    }, [path]);


    // 示例：从Django API获取数据
    // useEffect(() => {
    //   const fetchData = async () => {
    //     try {
    //       const response = await axios.get('/api/page-data/');
    //       setData(response.data);
    //     } catch (error) {
    //       console.error('Error fetching data:', error);
    //       // 如果API失败，使用静态数据作为fallback
    //       setData(pageData);
    //     }
    //   };
    //   fetchData();
    // }, []);

    const handleProcess = async (formData: any) => {
        console.log('Processing image:', formData);
        // 示例：向Django API发送处理请求
        // try {
        //   const formDataToSend = new FormData();
        //   formDataToSend.append('prompt', formData.prompt);
        //   if (formData.file) {
        //     formDataToSend.append('image', formData.file);
        //   } else if (formData.imageUrl) {
        //     formDataToSend.append('image_url', formData.imageUrl);
        //   }
        //   
        //   const response = await axios.post('/api/process-image/', formDataToSend, {
        //     headers: {
        //       'Content-Type': 'multipart/form-data',
        //     },
        //   });
        //   
        //   console.log('Processing result:', response.data);
        // } catch (error) {
        //   console.error('Error processing image:', error);
        // }
    };

    if (loading) {
        return (
            <>
                <Helmet>
                    <title>WaveSpeed - 加载中...</title>
                </Helmet>
                <div className="text-white p-4">加载中...</div>
            </>
        );
    }
    if (error) {
        return (
            <>
                <Helmet>
                    <title>WaveSpeed - 加载失败</title>
                </Helmet>
                <div className="text-red-500 p-4">请求失败：{error}</div>
            </>
        );
    }
    return (
        <>
            <Helmet>
                <title>WaveSpeed - {data.title} </title>
            </Helmet>
            <div className="min-h-screen">
                <Navigation nav={data.nav} />
                <main id="main-content">
                    <HeroSection hero={data.hero} onProcess={handleProcess} />
                    <TrustIndicators indicators={data.trustIndicators} />
                    <ExamplesSection examples={data.examples} />
                    <FeaturesSection features={data.features} />
                    <HowItWorksSection howItWorks={data.howItWorks} />
                    <TestimonialsSection testimonials={data.testimonial} />
                    <FAQSection faq={data.faq} />
                    <CTASection cta={data.footer} />
                </main>
                <Footer footer={data.footer} />
            </div>
        </>
    );
}
