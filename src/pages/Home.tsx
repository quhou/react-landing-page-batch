import { useState, useEffect } from 'react';
import Navigation from '../components/Navigation';
import HeroSection from '../components/HeroSection';
import CompareSection from '../components/CompareSection';
import HowItWorksSection from '../components/HowItWorksSection';
import EndlessPossibilitiesSection from '../components/EndlessPossibilitiesSection';
// import ProTipSection from '../components/ProTipSection';
import SuccessStoriesSection from '../components/SuccessStoriesSection';
import ModelComparisonSection from '../components/ModelComparisonSection';
import RelatedAIToolsSection from '../components/RelatedAIToolsSection';
import FAQSection from '../components/FAQSection';
import CTASection from '../components/CTASection';
import Footer from '../components/Footer';
import { Helmet } from 'react-helmet-async';
import { initialPageData, type PageData } from '@/types';
// import axios from 'axios';
import { BASE_URL, getCurLang, getKeyword, setCurLang, setUtilsAllKeywordData } from '@/lib/utils';
import { useParams } from 'react-router-dom';

export default function Home() {
    const [keywordData, setKeywordData] = useState<any>([]); // 初始为 null，而不是 []
    const [data, setData] = useState<any>(initialPageData); // 初始为 null，而不是 []
    const [loading, setLoading] = useState(true);
    const [keywordLoading, setKeywordLoading] = useState(true);
    const [error, setError] = useState(null);
    const keyword = getKeyword();
    const params = useParams();
    const text = params["*"] || "";

    const fetchKeywordData = async () => {
        try {
            const res = await fetch(`${BASE_URL}/api/keyword_map`);
            if (!res.ok) throw new Error("Network error");
            const json = await res.json();
            setKeywordData(json);
            setUtilsAllKeywordData(json)

            setCurLang(json[text].language)

        } catch (err: any) {
            setError(err.message);
            console.error(err)
        } finally {
            setKeywordLoading(false);
        }
    };
    const fetchPageData = async () => {
        try {
            const res = await fetch(`${BASE_URL}/api/feature/${keyword}`);
            if (!res.ok) throw new Error("Network error");
            const json = await res.json();
            setData(json);
            console.log(json)
        } catch (err: any) {
            setError(err.message);
            console.error(err)
        } finally {
            setLoading(false);
        }
    };
    useEffect(() => {
        fetchKeywordData()
        fetchPageData()
        // setData(TestData);
        // setLoading(false);
    }, [keyword]);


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

    if (loading || keywordLoading) {
        return (
            <>
                <Helmet>
                    <title>WaveSpeed - loading...</title>
                </Helmet>
            </>
        );
    }
    if (error) {
        return (
            <>
                <Helmet>
                    <title>WaveSpeed - loading error</title>
                </Helmet>
                <div className="text-red-500 p-4 flex w-full h-full justify-center items-center">404 This page could not be found.</div>
            </>
        );
    }
    return (
        <>
            <Helmet>
                <title>WaveSpeed - {data.title} </title>
                <meta name="keywords" content={data.meta.keywords}></meta>
                <meta name="description" content={data.meta.description}></meta>
                <meta name="robots" content="index, follow"></meta>
                <meta name="googlebot" content="index, follow, max-video-preview:-1, max-image-preview:large, max-snippet:-1"></meta>
                <meta property="og:title" content={data.title}></meta>
                <meta property="og:description" content={data.meta.description}></meta>
                <meta property="og:site_name" content={data.title}></meta>
                <meta property="og:type" content="website"></meta>
                <meta name="twitter:card" content="summary_large_image"></meta>
                <meta name="twitter:title" content={data.title}></meta>
                <meta name="twitter:description" content={data.meta.description}></meta>
            </Helmet>
            <Navigation header={data.header} />
            <HeroSection hero={data.hero} />
            <CompareSection compare={data.compare} />
            <HowItWorksSection howItWorks={data.howItWorks || data.compare.howItWorks} />
            <EndlessPossibilitiesSection endlessPossibilities={data.endlessPossibilities || data.compare.endlessPossibilities} />
            {/* <ProTipSection proTip={data.proTip} /> */}
            <SuccessStoriesSection successStories={data.successStories || data.compare.successStories} />
            <ModelComparisonSection modelComparison={data.modelComparison} />
            <RelatedAIToolsSection relatedAITools={data.relatedAITools} data={keywordData} />
            <FAQSection faq={data.faq} />
            <CTASection cta={data.cta} />
            <Footer footer={data.footer} />
        </>
    );
}
