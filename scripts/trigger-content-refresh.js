#!/usr/bin/env node

/**
 * Manual Content Refresh Trigger Script
 *
 * This script manually triggers all content refresh edge functions.
 * Useful for testing or forcing an immediate update outside the scheduled time.
 *
 * Usage:
 *   node scripts/trigger-content-refresh.js [options]
 *
 * Options:
 *   --news       Trigger only news articles refresh
 *   --twitter    Trigger only Twitter/X posts refresh
 *   --linkedin   Trigger only LinkedIn posts refresh
 *   --all        Trigger all refreshes (default)
 */

const SUPABASE_URL = process.env.VITE_SUPABASE_URL || 'https://ftwloueimgfdrlybcoec.supabase.co';
const SUPABASE_ANON_KEY = process.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZ0d2xvdWVpbWdmZHJseWJjb2VjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ4Njc1NTUsImV4cCI6MjA4MDQ0MzU1NX0.zG18mRjrfaZKY20WsDmEIZfQC937ErpnEuD6JSGoZr4';

const args = process.argv.slice(2);
const triggerNews = args.includes('--news') || args.includes('--all') || args.length === 0;
const triggerTwitter = args.includes('--twitter') || args.includes('--all') || args.length === 0;
const triggerLinkedIn = args.includes('--linkedin') || args.includes('--all') || args.length === 0;

async function callEdgeFunction(name, endpoint, body = {}) {
  const url = `${SUPABASE_URL}/functions/v1/${endpoint}`;

  console.log(`\n🔄 Triggering ${name}...`);
  console.log(`   URL: ${url}`);

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
      },
      body: JSON.stringify(body),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error(`❌ ${name} failed with status ${response.status}`);
      console.error(`   Error:`, data.error || data.details || 'Unknown error');
      return { success: false, error: data };
    }

    console.log(`✅ ${name} completed successfully`);
    console.log(`   Result:`, data.message || 'Success');
    if (data.cached !== undefined) {
      console.log(`   Items cached: ${data.cached}`);
    }

    return { success: true, data };
  } catch (error) {
    console.error(`❌ ${name} failed with error:`, error.message);
    return { success: false, error: error.message };
  }
}

async function main() {
  console.log('═══════════════════════════════════════════════');
  console.log('  AsterionDB Content Refresh Trigger');
  console.log('═══════════════════════════════════════════════');

  const results = [];

  if (triggerNews) {
    const result = await callEdgeFunction(
      'News Articles',
      'fetch-news-articles',
      {}
    );
    results.push({ name: 'News Articles', ...result });
  }

  if (triggerTwitter) {
    const result = await callEdgeFunction(
      'Twitter/X Posts',
      'fetch-tweets',
      { username: 'dbAsterion', max_results: 10 }
    );
    results.push({ name: 'Twitter/X Posts', ...result });
  }

  if (triggerLinkedIn) {
    const result = await callEdgeFunction(
      'LinkedIn Posts',
      'fetch-linkedin-posts',
      { company_url: 'https://www.linkedin.com/company/asterion-db', max_results: 10 }
    );
    results.push({ name: 'LinkedIn Posts', ...result });
  }

  console.log('\n═══════════════════════════════════════════════');
  console.log('  Summary');
  console.log('═══════════════════════════════════════════════\n');

  const successful = results.filter(r => r.success).length;
  const failed = results.filter(r => !r.success).length;

  results.forEach(result => {
    const icon = result.success ? '✅' : '❌';
    console.log(`${icon} ${result.name}: ${result.success ? 'Success' : 'Failed'}`);
  });

  console.log(`\nTotal: ${results.length} | Success: ${successful} | Failed: ${failed}`);

  if (failed > 0) {
    console.log('\n⚠️  Some refreshes failed. Check the errors above for details.');
    console.log('Common issues:');
    console.log('  - Missing environment variables (TWITTER_BEARER_TOKEN, RAPIDAPI_KEY)');
    console.log('  - API rate limits');
    console.log('  - Network connectivity');
    process.exit(1);
  } else {
    console.log('\n🎉 All content refreshes completed successfully!');
    console.log('\n💡 Tip: Clear your browser localStorage to see the fresh content immediately.');
    process.exit(0);
  }
}

// Handle uncaught errors
process.on('unhandledRejection', (error) => {
  console.error('\n❌ Unhandled error:', error);
  process.exit(1);
});

// Run the script
main();
