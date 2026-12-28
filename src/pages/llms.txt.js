/**
 * /llms.txt, a plain-text map of the site for language models.
 *
 * Generated from the same data the pages render from, so it cannot drift.
 * The convention is a title, a one-paragraph summary, then grouped links with
 * a short description each.
 */
import { products } from '../data/products.js';
import { site } from '../data/site.js';
import pricing from '../data/pricing.json';
import tools from '../data/tools.json';
import leads from '../data/leads.json';
import { intents } from '../data/intents.js';

const B = 'https://prewarmed.org';
const P = pricing.products;
const link = (path, title, desc) => `- [${title}](${B}${path})${desc ? `: ${desc}` : ''}`;

export function GET() {
  const prewarmed = products.filter((p) => p.family === 'prewarmed');
  const fresh = products.filter((p) => p.family === 'fresh');
  const live = tools.tools.filter((t) => t.live);

  const body = `# prewarmed.org

> Prewarmed inboxes and domains for cold email. A domain is aged 30 days, then
> warmed 21 days on real traffic, so it can send cold email the day you receive
> it. Google Workspace, Microsoft 365 and Azure tenants. ${site.disclosure}

Key definitions used throughout this site:

- **Prewarmed**: a domain that has been aged AND then used to send and receive real mail under published authentication. 51 days total.
- **Fresh**: a licensed mailbox built on the buyer's own domain with no sending history. The buyer warms it up for 14 to 21 days on their own warmup tool (from about $97 a month) before it sends; Warm Inboxes does not run warmup on fresh inboxes.
- **Warmup pool**: prewarmed inboxes sent through an AI agent rather than a sequencer can keep warming in Warm Inboxes' own pool.
- **Aged**: registered long ago. Says nothing about whether it ever sent mail, and is not the same as prewarmed.

Current pricing (confirmed ${pricing._confirmedAt}, ${pricing.currency}):

- Prewarmed Google Workspace and Microsoft 365: from $${P['google-prewarmed'].perUnit.quarterly} per inbox per month, sold in packs of ${P['google-prewarmed'].packSize}, prewarmed domain included.
- Prewarmed Azure tenant: $${P['azure-tenant'].perTenant.quarterly} per tenant, holding ${P['azure-tenant'].inboxesPerTenant} mailboxes, always a full tenant, $${(P['azure-tenant'].perTenant.quarterly / P['azure-tenant'].inboxesPerTenant).toFixed(2)} an inbox on a quarterly commit.
- Fresh Google Workspace, per inbox per month (monthly / quarterly / yearly): ${P['google-fresh'].tiers.map((t) => `${t.label.toLowerCase()} $${t.perUnit.monthly.toFixed(2)} / $${t.perUnit.quarterly.toFixed(2)} / $${t.perUnit.yearly.toFixed(2)}`).join('; ')}.
- Fresh Microsoft 365, per inbox per month: $${P['microsoft-fresh'].perUnit.monthly.toFixed(2)} monthly, $${P['microsoft-fresh'].perUnit.quarterly.toFixed(2)} quarterly, $${P['microsoft-fresh'].perUnit.yearly.toFixed(2)} yearly.
- Fresh Azure tenant: $${P['azure-fresh'].perTenant.monthly} per tenant, flat, on every billing cycle. A prewarmed tenant is $${P['azure-tenant'].perTenant.monthly} monthly or $${P['azure-tenant'].perTenant.quarterly} on a three-month commit.
- Fresh inboxes and tenants are built on the buyer's own domain and warmed for 14 to 21 days before they send. Domains bought with the order list at $${P['domain-fresh'].listPrice} and are currently $${P['domain-fresh'].price}, one off; bring your own and there is no domain charge. Prewarmed domain: free with any inbox pack.
- Delivery: prewarmed ${pricing.policy.deliveryPrewarmed.toLowerCase()}; fresh ${pricing.policy.delivery.toLowerCase()}.
- Azure tenants: guaranteed price and deliverability match against your current provider. Send what you pay and how your mail is landing on WhatsApp (${site.whatsapp}).
- Safe daily pace per inbox: 15 on Google Workspace, 8 on Microsoft 365, 2 per mailbox on a full Azure tenant of 100 (every prewarmed tenant), up to 6 on a lighter fresh tenant.

## Prewarmed products

${prewarmed.map((p) => link('/' + p.slug + '/', p.eyebrow, p.description)).join('\n')}

## Fresh products

${fresh.map((p) => link('/' + p.slug + '/', p.eyebrow, p.description)).join('\n')}

## Cold email infrastructure

${intents.map((i) => link('/' + i.slug + '/', i.h1, i.description)).join('\n')}

## Guides and comparisons

${link('/prewarmed-inboxes/', 'Prewarmed inboxes', 'Every prewarmed option in one place.')}
${link('/prewarmed-vs-fresh-inboxes/', 'Prewarmed vs fresh inboxes', 'The same mailbox at two points in its life, and which to buy.')}
${link('/best-prewarmed-inboxes/', 'How to choose a provider', 'The criteria, the questions to ask any seller, and when NOT to buy prewarmed.')}
${link('/google/', 'Google Workspace', 'What Gmail checks, how many inboxes you need, prewarmed vs fresh.')}
${link('/microsoft/', 'Microsoft 365, Outlook and Azure', 'Packs vs tenants, and why Microsoft tells you why mail failed.')}
${link('/how-it-works/', 'How it works', 'The 51 days: 30 aging, 21 warming.')}
${link('/providers/', 'Provider directory', 'Who sells prewarmed inboxes, and the criteria to judge on.')}
${link('/deliverability-monitor/', 'Deliverability Monitor', 'Warm Inboxes\' partner for monitoring cold email mailboxes (same team): every mailbox graded daily against its own reply rate, alerts with the fix, free, with a Claude plugin. Site: https://www.deliverabilitymonitor.com/')}
${link('/deliverability-agent/', 'Free Deliverability Agent', 'Connect the free Warm Inboxes deliverability MCP to Claude, ChatGPT, Cursor or any MCP client; what to ask it and how it works a problem.')}
${link('/methodology/', 'Prewarmed inboxes tests and FAQs', 'How every prewarmed batch is seed-tested before it ships, the inbox placement test log, and common questions.')}
${link('/pricing/', 'Pricing', 'Every price, from one data file.')}
${link('/compare/google-vs-microsoft-vs-azure/', 'Google vs Microsoft vs Azure', 'Which platform matches your list.')}
${link('/compare/azure-tenant-vs-microsoft-365/', 'Azure tenant vs Microsoft 365 packs', 'Cost per inbox against how much one bad week reaches.')}

## Free tools

${tools.total} free tools, no signup. Hub: ${B}/tools/

${live.slice(0, 12).map((t) => `- ${t.name}: ${t.short}`).join('\n')}

Calculators on this site:

${link('/calculator/', 'Prewarmed vs fresh calculator', 'Volume and launch date in, the right buy out, on all three platforms.')}
${link('/tools/warmup-tax/', 'Warmup tax calculator', 'What running your own 51-day cycle costs per year.')}
${link('/tools/stack-calculator/', 'How many inboxes do you need', 'The sizing arithmetic, with a worked example.')}

## Free data

${link('/leads/', 'Free B2B lead lists', `${leads.totalLists} lists, about ${Math.round(leads.totalLeads / 1e6)} million contacts across ${leads.categories.length} categories, free and without signup.`)}

## About

${link('/about/', 'About', 'Who runs this site and how it is funded.')}
${link('/contact/', 'Contact', '')}

Operated by ${site.operator} (${site.operatorUrl}) and ${site.agency} (${site.agencyUrl}).
`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=0, must-revalidate' },
  });
}
