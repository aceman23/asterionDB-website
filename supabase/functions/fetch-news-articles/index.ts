import { createClient } from 'npm:@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Client-Info, Apikey',
};

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  try {
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    const sampleArticles = [
      {
        title: 'AI-Powered Database Optimization: The Future of Data Management',
        content: 'Artificial intelligence is revolutionizing how databases are managed and optimized. Machine learning algorithms can now predict query patterns, automatically tune indexes, and optimize storage allocation in real-time, leading to unprecedented performance improvements.',
        excerpt: 'Discover how AI is transforming database management with intelligent optimization and predictive analytics.',
        keywords: ['AI', 'Database', 'Machine Learning', 'Optimization'],
        published_date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
        author: 'Sarah Chen',
        image_url: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg',
        external_url: 'https://techcrunch.com',
        source: 'TechCrunch'
      },
      {
        title: 'Blockchain Technology Enhances Database Security and Transparency',
        content: 'Organizations are increasingly adopting blockchain-based database solutions to ensure data integrity and create immutable audit trails. This technology provides unprecedented security and transparency for critical business data.',
        excerpt: 'Learn how blockchain is being integrated with traditional databases to create secure, transparent data systems.',
        keywords: ['Blockchain', 'Security', 'Database', 'Data Integrity'],
        published_date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
        author: 'Michael Roberts',
        image_url: 'https://images.pexels.com/photos/844124/pexels-photo-844124.jpeg',
        external_url: 'https://ciobulletin.com',
        source: 'CIO Bulletin'
      },
      {
        title: 'The Rise of Distributed Databases in Cloud Computing',
        content: 'Cloud-native distributed databases are becoming the standard for modern applications. These systems offer horizontal scalability, high availability, and global distribution capabilities that traditional databases cannot match.',
        excerpt: 'Explore the advantages of distributed databases in the cloud era and why they are essential for modern applications.',
        keywords: ['Cloud Computing', 'Distributed Systems', 'Database', 'Scalability'],
        published_date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
        author: 'Emily Watson',
        image_url: 'https://images.pexels.com/photos/1148820/pexels-photo-1148820.jpeg',
        external_url: 'https://news.google.com/technology',
        source: 'Google Technology News'
      },
      {
        title: 'Zero-Trust Security Models Reshape Database Access Control',
        content: 'Zero-trust security is transforming how organizations protect their databases. By verifying every access request and eliminating implicit trust, companies can significantly reduce the risk of data breaches and unauthorized access.',
        excerpt: 'Understand how zero-trust security principles are being applied to database access control and protection.',
        keywords: ['Security', 'Zero-Trust', 'Access Control', 'Database'],
        published_date: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
        author: 'David Martinez',
        image_url: 'https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg',
        external_url: 'https://techcrunch.com',
        source: 'TechCrunch'
      },
      {
        title: 'Real-Time Analytics Transform Business Intelligence Landscape',
        content: 'Modern databases with built-in real-time analytics capabilities are enabling businesses to make faster, data-driven decisions. Stream processing and in-memory computing technologies are making real-time insights accessible to organizations of all sizes.',
        excerpt: 'Discover how real-time analytics capabilities are changing the way businesses leverage their data.',
        keywords: ['Analytics', 'Real-Time', 'Business Intelligence', 'Database'],
        published_date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
        author: 'Jennifer Lee',
        image_url: 'https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg',
        external_url: 'https://ciobulletin.com',
        source: 'CIO Bulletin'
      },
      {
        title: 'Graph Databases Power Next-Generation Social Networks',
        content: 'Graph databases are becoming essential for applications that need to manage complex relationships. From social networks to fraud detection, these specialized databases excel at traversing connections and uncovering hidden patterns.',
        excerpt: 'Learn why graph databases are the perfect solution for relationship-heavy applications and complex data networks.',
        keywords: ['Graph Database', 'Social Networks', 'Relationships', 'Data Modeling'],
        published_date: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString(),
        author: 'Alex Thompson',
        image_url: 'https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg',
        external_url: 'https://news.google.com/technology',
        source: 'Google Technology News'
      },
      {
        title: 'Quantum Computing: The Next Frontier for Database Technology',
        content: 'Researchers are exploring how quantum computing could revolutionize database operations. Quantum algorithms promise exponential speedups for certain types of queries and could unlock new possibilities in data analysis and encryption.',
        excerpt: 'Explore the potential impact of quantum computing on database technology and future data processing.',
        keywords: ['Quantum Computing', 'Database', 'Innovation', 'Research'],
        published_date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
        author: 'Dr. Rachel Kim',
        image_url: 'https://images.pexels.com/photos/2599244/pexels-photo-2599244.jpeg',
        external_url: 'https://techcrunch.com',
        source: 'TechCrunch'
      },
      {
        title: 'Serverless Databases Simplify Application Development',
        content: 'Serverless database platforms are eliminating the operational overhead of database management. Developers can now focus on building applications while the platform handles scaling, backups, and maintenance automatically.',
        excerpt: 'See how serverless databases are making it easier for developers to build scalable applications.',
        keywords: ['Serverless', 'Database', 'Development', 'Cloud'],
        published_date: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString(),
        author: 'Chris Anderson',
        image_url: 'https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg',
        external_url: 'https://ciobulletin.com',
        source: 'CIO Bulletin'
      }
    ];

    const { data: insertedData, error } = await supabase
      .from('news_articles')
      .upsert(sampleArticles, {
        onConflict: 'title',
        ignoreDuplicates: true
      })
      .select();

    if (error) {
      return new Response(
        JSON.stringify({ error: 'Failed to cache news articles', details: error }),
        {
          status: 500,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    return new Response(
      JSON.stringify({
        message: 'News articles cached successfully',
        cached: insertedData?.length || 0,
        articles: insertedData
      }),
      {
        status: 200,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  } catch (error) {
    return new Response(
      JSON.stringify({
        error: 'Internal server error',
        details: error instanceof Error ? error.message : 'Unknown error'
      }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});