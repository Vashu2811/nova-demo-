/**
 * Dashboard Configuration
 *
 * This JSON file defines the entire dashboard structure.
 * No React JSX needed - just pure JSON configuration!
 *
 * The DynamicRenderer reads this config and automatically renders:
 * - Which components to show
 * - What data to pass to each component
 * - How to layout components
 * - Component behavior
 */

import { DashboardConfig } from "@/types/dashboard";

export const accountGuardianDashboard: DashboardConfig = {
  title: "Account Guardian",
  description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
  components: [
    // 1. Header with refresh button
    {
      id: "header",
      component: "Header",
      props: {
        title: "Account Guardian",
        description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
      },
    },

    // 5. Company Info Section
    {
      id: "company-section",
      component: "GridContainer",
      props: {
        columns: 1,
      },
      children: [
        {
          id: "company-header",
          component: "Header",
          props: {
            title: "TechGear Solutions Inc.",
          },
        },
        {
          id: "company-metrics",
          component: "GridContainer",
          props: {
            columns: 4,
            gap: "medium",
          },
          children: [
            {
              id: "marketplace-metric",
              component: "MetricCard",
              props: {
                title: "Marketplace",
                value: "US",
                status: "healthy",
              },
            },
            {
              id: "fulfillment-metric",
              component: "MetricCard",
              props: {
                title: "Fulfillment",
                value: "FBM",
                status: "critical",
              },
            },


            
            {
              id: "account-age-metric",
              component: "MetricCard",
              props: {
                title: "Account Age",
                value: "540",
                unit: "Days",
                status: "healthy",
              },
            },
            {
              id: "ahr-score-metric",
              component: "MetricCard",
              props: {
                title: "AHR Score",
                value: "485/1000",
                status: "warning",
              },
            },
          ],
        },
      ],
    },

    // 6. Risk Dashboard Section - Main KPIs
    {
      id: "risk-dashboard",
      component: "GridContainer",
      props: {
        columns: 2,
        gap: "medium",
      },
      children: [
        // Left: Risk Score Card
        {
          id: "risk-score-card",
          component: "RiskScoreCard",
          props: {
            score: 68,
            maxScore: 100,
            violations: 3,
            status: "critical",
            timelineData: [
              { label: "In 7 Days", percentage: 22 },
              { label: "In 14 Days", percentage: 42 },
              { label: "In 30 Days", percentage: 61 },
            ],
          },
        },

        // Middle column: ODR and Pre-Fulfill metrics
        {
          id: "middle-column",
          component: "ThreeColumnLayout",
          props: {},
          children: [
            {
              id: "odr-metric",
              component: "MetricCard",
              props: {
                title: "Order Defect Rate (ODR)",
                value: "0.88%",
                status: "warning",
                threshold: "Amazon Threshold: <1.0%",
                usagePercentage: 88,
                bufferRemaining:
                  "Buffer remaining: 0.12% • Trend: Deteriorating",
              },
            },
            {
              id: "pre-fulfill-metric",
              component: "MetricCard",
              props: {
                title: "Pre-Fulfill. Cancel Rate",
                value: "1.5%",
                status: "healthy",
                threshold: "Amazon Threshold: <2.5%",
                usagePercentage: 60,
                bufferRemaining: "Buffer remaining: 1.0% • Trend: Stable",
              },
            },
          ],
        },

        // Right column: LSR and VTR metrics
        {
          id: "right-column",
          component: "ThreeColumnLayout",
          props: {},
          children: [
            {
              id: "lsr-metric",
              component: "MetricCard",
              props: {
                title: "Late Shipment Rate (LSR)",
                value: "3.7%",
                status: "critical",
                threshold: "Amazon Threshold: <4.0%",
                usagePercentage: 92.5,
                bufferRemaining:
                  "Buffer remaining: 0.3% • Only -8 late shipments until breach",
              },
            },
            {
              id: "vtr-metric",
              component: "MetricCard",
              props: {
                title: "Valid Tracking Rate (VTR)",
                value: "97%",
                status: "healthy",
                threshold: "Amazon Threshold: >95%",
                usagePercentage: 0,
                bufferRemaining: "Above threshold by 2% • Trend: Stable",
              },
            },
          ],
        },
      ],
    },
    // 2. Active Policy Violations Section
    {
      id: "active-violations",
      component: "ActiveViolationsCard",
      props: {
        violations: [
          {
            title: "Late Shipment Rate",
            severity: "critical",
            usage: "92.5% of 93% threshold",
            buffer: "0.3% buffer left",
            details: [
              "8-12 late shipments can trigger breach",
              "USPS Priority showing delivery degradation",
              "Fix required within 48 hours",
            ],
            primaryAction: { label: "View Detail", color: "red" },
            secondaryAction: { label: "Switch to FBA", color: "blue" },
          },
          {
            title: "Inauthentic Product Claim",
            severity: "high",
            usage: "36 days pending",
            buffer: "Overdue",
            details: [
              "ASIN: B07ABC456",
              "No Plan of Action submitted",
              "Suspension risk increasing daily",
            ],
            primaryAction: { label: "Gather Documents", color: "orange" },
            secondaryAction: { label: "Submit Plan of Action", color: "blue" },
          },
        ],
      },
    },

    // 3. Recommended Action Plan Section (Header)
    {
      id: "recommended-actions-header",
      component: "Header",
      props: {
        title: "Recommended Action Plan",
      },
    },
    // 4. Action Cards Grid
    {
      id: "action-cards",
      component: "GridContainer",
      props: {
        columns: 2,
        gap: "medium",
      },
      children: [
        {
          id: "action-1",
          component: "ActionCard",
          props: {
            title: "Submit Plan of Action for Authenticity Claim",
            description:
              "Gather supplier invoices and submit POA through Seller Central",
            timeEstimate: "15-20 min",
            priority: "urgent",
            actionLabel: "Start Now",
            actionColor: "red",
          },
        },
        {
          id: "action-2",
          component: "ActionCard",
          props: {
            title: "Switch Top 5 SKUs to FBA",
            description:
              "Eliminates LSR risk completely for high-volume products",
            timeEstimate: "30 Min",
            priority: "urgent",
            actionLabel: "Setup FBA",
            actionColor: "red",
          },
        },
        {
          id: "action-3",
          component: "ActionCard",
          props: {
            title: "Proactive Customer Outreach",
            description:
              "Contact recent buyers to prevent additional A-to-Z claims",
            timeEstimate: "20 min",
            priority: "high",
            actionLabel: "Generate Emails",
            actionColor: "blue",
          },
        },
        {
          id: "action-4",
          component: "ActionCard",
          props: {
            title: "Review Fulfillment Process",
            description: "Audit shipping workflow to identify delay causes",
            timeEstimate: "45 Min",
            priority: "high",
            actionLabel: "View Guide",
            actionColor: "blue",
          },
        },
      ],
    },
  ],
};
