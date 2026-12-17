const projects = [
  {
    slug: "trust-verification-copy",
    label: "Trust & verification",
    title: "Designing trust-building verification copy",
    type: "Flagship case study",
    role: "UX Writer/Content Designer",
    company: "Confidential product company",
    context: "Onboarding and identity verification flow",
    skills: ["UX Writing", "Progressive Disclosure", "Trust & Safety Copy"],
    summary:
      "Improved a sensitive verification flow with progressive disclosure, field-level guidance, and reassurance copy that helped users understand why personal information was required.",
    problem: "Users were dropping off during onboarding when asked for sensitive personal details, with no clear reason given.",
    whatIDid: "Designed a progressive-disclosure pattern with an explicit “Why do we need this?” prompt, plus field-level reassurance copy tied to regulatory requirements.",
    result: "Verification reads as a security step users understand, not an unexplained data request.",
    thumbnail: "assets/thumb-trust.svg",
    artifact: "assets/trust-verification-mockup.png",
    artifactAlt: "Verification screen showing field-level support and trust-building copy.",
    artifactWidth: 599,
    artifactHeight: 1266,
    pullQuote: "“Why do we need your information?”",
    sections: [
      {
        heading: "The Challenge",
        body: [
          "Users were dropping off during onboarding when asked to provide sensitive personal details. The flow needed to meet verification and regulatory requirements, but the content did not give users enough context to understand why the information was needed or how it would be used.",
          "The content challenge was to make the verification flow feel clear, secure, and respectful without overloading users with legal or compliance-heavy language."
        ]
      },
      {
        heading: "My Role",
        list: [
          "Collaborated with the product designer on content placement and interaction patterns.",
          "Explored UX text options for sensitive moments in the flow.",
          "Recommended field-level support using information icons and tooltips.",
          "Created a progressive-disclosure pattern for users who needed more context."
        ]
      },
      {
        heading: "Content Decisions",
        body: [
          "The strongest pattern was an active question trigger: \"Why do we need your information?\" Users could click or hover to reveal a short explanation, keeping the default UI clean while making reassurance available when needed.",
          "The copy explained the purpose of verification, connected the request to regulatory requirements, and reassured users that their data was secure and used only for verification."
        ]
      },
      {
        heading: "Outcome",
        body: [
          "The updated content gave users clearer context around sensitive data requests and helped frame verification as a security and regulatory step rather than an unexplained data request.",
          "Specific metrics for this flow aren't public, so this case study focuses on the content strategy, interaction decisions, and trust-building patterns behind it."
        ]
      },
      {
        heading: "What Shipped",
        shipped: [
          "A progressive-disclosure pattern triggered by an explicit “Why do we need your information?” prompt.",
          "Field-level reassurance copy connecting each request to regulatory requirements and data security.",
          "A verification flow reframed as a security step, not an unexplained data request."
        ]
      }
    ]
  },
  {
    slug: "error-message-standardization",
    label: "Content systems",
    title: "Standardizing error messages across B2C and B2B",
    type: "Flagship case study",
    role: "UX Writer/Content Designer",
    company: "Confidential product company",
    context: "Cross-product content system for B2C and B2B",
    skills: ["Content Systems", "Design Ops", "Figma Libraries", "AI-Assisted Tooling"],
    summary:
      "Led an initiative to create one unified error-message source of truth across B2C and B2B products, then connected it to Figma and an AI-assisted validator for faster use.",
    problem: "Error messages were written inconsistently across B2C and B2B teams, with no shared source of truth.",
    whatIDid: "Consolidated every team's messages into one sheet, built a standardized copy pool, shipped it into the Figma library, and built a Claude-powered validator plugin.",
    result: "One error-message system adopted across products, with a Figma plugin for fast review.",
    thumbnail: "assets/thumb-error-system.svg",
    artifact: "assets/error-message-system-workflow.png",
    artifactAlt: "Workflow showing how scattered error messages became a unified copy system.",
    artifactWidth: 1400,
    artifactHeight: 820,
    pullQuote: "Give users a clear next step whenever possible.",
    sections: [
      {
        heading: "The Challenge",
        body: [
          "Error messages across B2C and B2B product experiences were being written in different styles by different product teams. Each writer had context for their own product area, but there was no unified source of truth for reviewing, aligning, and reusing messages across the wider product ecosystem.",
          "The intent was bigger than improving individual messages. The goal was to create a shared error-message system: one consolidated sheet, one standardized copy pool, design-library adoption in Figma, and a quick way for designers and writers to validate copy without manually searching through documentation."
        ]
      },
      {
        heading: "My Role",
        list: [
          "Asked writers across products to collect existing error messages from their areas.",
          "Consolidated the messages into one shared sheet for cross-review.",
          "Grouped errors by scenario and user need.",
          "Created the final standardized copy pool after review and iteration.",
          "Added the standardized patterns to the Figma design library.",
          "Fed the guidelines and copy pool into Claude so the AI workflow could understand the standards.",
          "Created the UXW Error Message Validator for quick review inside Figma."
        ]
      },
      {
        heading: "The System I Created",
        body: [
          "The work moved through four connected layers. First, writers gathered error messages from their own products. I consolidated everything into one sheet so the team could compare language, identify duplication, spot inconsistencies, and align on better patterns.",
          "After review and iteration, the approved messages became a standardized copy pool. Those patterns were then added to the Figma design library so designers could access them where product screens were being created.",
          "To make the system easier to use, I fed the guidelines and approved patterns into Claude and created the UXW Error Message Validator: a Figma plugin workflow that could check selected text layers against the standard, flag issues, and suggest improved copy."
        ]
      },
      {
        heading: "Principles",
        list: [
          "Be specific when the product knows what happened.",
          "Give users a clear next step whenever possible.",
          "Use plain language instead of system or backend terms.",
          "Avoid blaming the user.",
          "Keep messages short enough for UI constraints.",
          "Add support paths when users may not be able to resolve the issue alone."
        ]
      },
      {
        heading: "Workflow",
        table: {
          headers: ["Layer", "What happened", "Why it mattered"],
          rows: [
            ["Unified sheet", "Messages from B2C and B2B writers were consolidated into one review space.", "Made inconsistencies visible and created a shared alignment point."],
            ["Standardized copy pool", "Reviewed messages were rewritten into reusable patterns.", "Reduced one-off writing and gave teams approved starting points."],
            ["Figma design library", "Approved patterns were added to the design library.", "Brought content standards closer to designers' daily workflow."],
            ["Claude knowledge", "Guidelines and patterns were fed into Claude.", "Helped the AI workflow understand the team's UX writing standards."],
            ["Figma validator", "Designers and writers could check selected text layers quickly.", "Made error-message review faster and easier to apply in context."]
          ]
        }
      },
      {
        heading: "Sample Pattern Pool",
        table: {
          headers: ["Error type", "Reusable pattern", "Example"],
          rows: [
            ["Missing information", "Add [field] to continue.", "Add your phone number to continue."],
            ["Expired code", "Code expired. Request a new one.", "Code expired. Request a new one."],
            ["Existing account", "This [identifier] is linked to an existing account. [Action].", "This email is linked to an existing account. Try signing in or use a different one."],
            ["Support escalation", "We could not [action]. Try again or contact support.", "We could not verify your account. Try again or contact support."]
          ]
        }
      },
      {
        heading: "What Shipped",
        shipped: [
          "One consolidated, cross-product error-message sheet replacing scattered per-team copy.",
          "A standardized, reusable copy pool adopted into the Figma design library.",
          "A Claude-powered UXW Error Message Validator plugin for fast in-Figma review."
        ]
      }
    ]
  },
  {
    slug: "ai-content-validator",
    label: "AI & workflow",
    title: "Creating an AI-assisted content validator",
    type: "Flagship case study",
    role: "UX Writer/Content Designer",
    company: "Confidential product company",
    context: "AI-assisted Figma workflow",
    skills: ["AI-Assisted Workflows", "Figma Plugin Design", "Content QA"],
    summary:
      "Created a Figma plugin workflow that helped designers and writers check selected text layers against UX writing standards and apply improved error messages in context.",
    problem: "The new error-message standard existed, but designers and writers had no fast way to check copy against it inside Figma.",
    whatIDid: "Built the UXW Error Message Validator, a Figma plugin that checks selected text against the standard and suggests fixes in place.",
    result: "Content governance built into the existing design workflow, not a separate review step.",
    thumbnail: "assets/thumb-ai-validator.svg",
    artifacts: [
      {
        src: "assets/error-message-system-workflow.png",
        alt: "Workflow showing the system behind the AI validator.",
        width: 1400,
        height: 820
      },
      {
        src: "assets/ai-content-validator-mockup.png",
        alt: "Figma plugin mockup for validating error messages.",
        width: 1400,
        height: 900
      }
    ],
    pullQuote: "This project shows how I use AI to support content judgment, not replace it.",
    sections: [
      {
        heading: "The Challenge",
        body: [
          "After standardizing error messages, the next challenge was adoption. The copy pool lived in a shared sheet and design library, but designers, writers, and product partners still needed a faster way to check whether an error message followed the standard while working inside Figma."
        ]
      },
      {
        heading: "The Tool",
        body: [
          "I created a Figma plugin called UXW Error Message Validator. The plugin let team members select a text layer, check the message against UX writing standards, review feedback, and either insert an improved version directly into the design or copy it for later use."
        ]
      },
      {
        heading: "Validation Criteria",
        list: [
          "Does the message explain what happened in plain language?",
          "Does it tell the user what to do next?",
          "Does it avoid blame, panic, or unnecessary politeness?",
          "Does it match the selected B2C or B2B context?",
          "Is it short enough for the UI?"
        ]
      },
      {
        heading: "What It Shows",
        body: [
          "This project shows how I use AI to support content judgment, not replace it. The tool brought content governance into the design workflow so teams could apply standards where product decisions were already happening."
        ]
      },
      {
        heading: "What Shipped",
        shipped: [
          "UXW Error Message Validator: a Figma plugin for checking text layers against UX writing standards.",
          "In-context suggestions teams could insert directly into design files or copy for later.",
          "Content governance built into the existing design workflow, not a separate review step."
        ]
      }
    ]
  },
  {
    slug: "product-language-system",
    label: "Product language",
    title: "Creating a product language system",
    type: "Flagship case study",
    role: "UX Writer/Content Designer",
    company: "Confidential product company",
    context: "Wallet and account terminology system",
    skills: ["Product Language", "Information Architecture", "Documentation"],
    summary:
      "Created a product language guide to clarify the relationship between a digital wallet and account feature, reducing user confusion and internal terminology inconsistency.",
    problem: "A digital wallet and a related account feature were named inconsistently, confusing users and internal teams.",
    whatIDid: "Led a language guide defining hierarchy, naming logic, and usage rules across wallet and account terminology.",
    result: "Reduced terminology ambiguity, plus a documented foundation ready for future localization.",
    thumbnail: "assets/thumb-language.svg",
    artifact: "assets/product-language-system-diagram.png",
    artifactAlt: "Diagram showing a product language hierarchy between a digital wallet and account feature.",
    artifactWidth: 1400,
    artifactHeight: 820,
    pullQuote: "A documented foundation that could scale across onboarding, help text, product surfaces, and future localization work.",
    sections: [
      {
        heading: "The Challenge",
        body: [
          "A financial product experience had two closely related concepts: a broad digital wallet and a more specific account used for payouts and payments. Because the two terms were sometimes used inconsistently, users and internal teams could misunderstand what each concept meant and how they worked together."
        ]
      },
      {
        heading: "My Role",
        body: [
          "I led this product language work because these were my main product areas. I created a language guide in Confluence and Google Docs to clarify hierarchy, naming logic, usage rules, and messaging examples."
        ]
      },
      {
        heading: "Content Decisions",
        list: [
          "Use the broader wallet concept as the primary user-facing term.",
          "Use the account term only when explaining specific financial actions.",
          "Avoid using related terms interchangeably.",
          "Prepare definitions and usage rules for future localization."
        ]
      },
      {
        heading: "Outcome",
        body: [
          "The guide reduced terminology ambiguity, supported more consistent payout messaging, and created a documented foundation that could scale across onboarding, help text, product surfaces, and future localization work."
        ]
      },
      {
        heading: "What Shipped",
        shipped: [
          "A language guide in Confluence and Google Docs clarifying hierarchy and naming logic.",
          "Reduced terminology ambiguity and more consistent payout messaging.",
          "A documented foundation ready for onboarding, help text, and future localization."
        ]
      }
    ]
  },
  {
    slug: "gaming-rewards-ux-writing",
    label: "Gaming UX",
    title: "UX writing direction for gaming rewards",
    type: "Supporting project page",
    role: "UX Writer/Content Designer",
    company: "Confidential product company",
    context: "Gaming quests and rewards experience",
    skills: ["Gaming UX", "Microcopy", "Progress & Reward Messaging"],
    summary:
      "Shaped design-stage UX copy for a gaming quests and rewards experience, including task instructions, progress states, reward messaging, and a recreated before/after copy sample.",
    problem: "A design-stage quests-and-rewards experience needed copy direction for tasks, progress, and reward moments.",
    whatIDid: "Set the content direction: short action-led instructions, clear progress states, and reward messaging that stayed motivating without being vague.",
    result: "A content direction and a recreated before/after example ready for the design team to build on.",
    thumbnail: "assets/thumb-rewards.svg",
    artifact: "assets/reward-points-copy-table-recreated.png",
    artifactAlt: "Neutral copy table showing before and after reward points copy improvements.",
    artifactWidth: 1400,
    artifactHeight: 920,
    pullQuote: "Tone that felt energetic without sacrificing usability.",
    sections: [
      {
        heading: "Project Snapshot",
        body: [
          "This was design-stage UX writing work for a player-facing gaming experience built around quests, in-game tasks, progress, and reward collection. Because the product is still in design, this is presented as a project page rather than a full case study."
        ]
      },
      {
        heading: "Content Direction",
        list: [
          "Short, action-led task instructions.",
          "Clear progress states.",
          "Reward messaging that felt motivating but not vague.",
          "Simple completion language.",
          "Tone that felt energetic without sacrificing usability."
        ]
      },
      {
        heading: "Before And After",
        body: [
          "One design-stage example involved improving copy for a reward points card. I recreated the artifact as a neutral copy table since the underlying product design is still unreleased, while preserving the content decision-making."
        ]
      },
      {
        heading: "What Shipped",
        shipped: [
          "Short, action-led task instructions and clear progress states.",
          "Reward messaging designed to feel motivating without being vague.",
          "A recreated before/after copy table showing the reward-points content decisions."
        ]
      }
    ]
  },
  {
    "slug": "xsolla-error-messages",
    "back": {
      "href": "#/work/xsolla",
      "label": "Back to Xsolla"
    },
    "label": "Content Design / Content Systems",
    "title": "Standardising error messages across B2B and B2C products",
    "company": "Xsolla",
    "subtitle": "UXW Error Message Validator, a Figma plugin",
    "summary": "I audited the error messages in Xsolla’s B2B and B2C products, agreed one standard with my team and built it into a Figma plugin.",
    "meta": [
      [
        "Role",
        "UX Writer/Content Designer"
      ],
      [
        "My part",
        "Audit, standard and plugin build"
      ],
      [
        "Built with",
        "Claude and GitLab"
      ],
      [
        "Where it runs",
        "Figma"
      ],
      [
        "Used by",
        "UX writers, designers, product owners and researchers"
      ]
    ],
    "sections": [
      {
        "heading": "The problem",
        "blocks": [
          {
            "type": "p",
            "text": "We needed to standardise how error messages are written across Xsolla’s products, both B2B and B2C."
          },
          {
            "type": "p",
            "text": "Messages were written differently from one product to another, with no single reference for teams to follow."
          },
          {
            "type": "h3",
            "text": "What the standard had to do"
          },
          {
            "type": "list",
            "items": [
              [
                "Work across products",
                "give B2B and B2C teams the same way of writing an error."
              ],
              [
                "Be agreed",
                "settle the wording and placeholders with the team."
              ],
              [
                "Be easy to reach",
                "sit in Figma, where screens are designed."
              ]
            ]
          }
        ]
      },
      {
        "heading": "From audit to plugin",
        "blocks": [
          {
            "type": "p",
            "text": "Before building anything, I audited our error messages across all Xsolla products."
          },
          {
            "type": "table",
            "headers": [
              "Step",
              "What happened"
            ],
            "rows": [
              [
                "Audit",
                "I audited the error messages in every product."
              ],
              [
                "Compile",
                "I gathered them into one sheet."
              ],
              [
                "Review",
                "I went through them with my team."
              ],
              [
                "Agree",
                "Together we agreed on the placeholders."
              ],
              [
                "Standardise",
                "I turned the agreed copy into our standard error message sheet."
              ],
              [
                "Build",
                "I built that sheet into a Figma plugin, the UXW Error Message Validator."
              ]
            ]
          },
          {
            "type": "images",
            "columns": 1,
            "images": [
              {
                "src": "assets/xsolla-plugin-framed.jpg?v=2",
                "alt": "Mockup of a laptop showing a password screen with the UX Error Messages Validator adding an approved message to it.",
                "width": 1600,
                "height": 900,
                "caption": "Mockup of the plugin adding an approved message to a password screen"
              }
            ]
          }
        ]
      },
      {
        "heading": "How people use it",
        "blocks": [
          {
            "type": "p",
            "text": "There are too many error messages to list every one, so the plugin works as a guide."
          },
          {
            "type": "list",
            "items": [
              [
                "Find",
                "search the approved messages, or filter by situation."
              ],
              [
                "Insert",
                "when a message fits your flow, select a text layer and add it, or copy the text."
              ],
              [
                "Adapt",
                "when your exact error isn’t there, look at how a similar one is written and follow the same pattern."
              ]
            ]
          },
          {
            "type": "h3",
            "text": "Small details that help"
          },
          {
            "type": "list",
            "items": [
              [
                "Format labels",
                "each message shows where it appears, such as inline, toast or banner."
              ],
              [
                "Placeholders",
                "markers like {Field name} show what to swap in."
              ],
              [
                "Its own error message",
                "if no text layer is selected, the plugin says “Select a text layer first”."
              ]
            ]
          }
        ]
      },
      {
        "heading": "What’s inside",
        "blocks": [
          {
            "type": "h3",
            "text": "Examples"
          },
          {
            "type": "table",
            "headers": [
              "Situation",
              "Example"
            ],
            "rows": [
              [
                "Form validation",
                "{Field name} must be at least {N} characters."
              ],
              [
                "Password",
                "That password is incorrect. Try again or reset it."
              ],
              [
                "Verification code",
                "Your code has expired. Request a new one."
              ],
              [
                "Authentication",
                "Your session has expired. Sign in again to continue."
              ],
              [
                "Permission and access",
                "You don't have permission to access these settings. Contact your manager to request access."
              ]
            ]
          },
          {
            "type": "h3",
            "text": "Situations covered"
          },
          {
            "type": "p",
            "text": "Payments and money, authentication, form validation, card management, accounts, verification and one-time codes, network and system, passwords, and permission and access. It also holds templates for empty states."
          }
        ]
      },
      {
        "heading": "Impact",
        "blocks": [
          {
            "type": "list",
            "items": [
              [
                "One standard",
                "B2B and B2C products share the same reference for error messages."
              ],
              [
                "Used across the team",
                "UX writers, designers, product owners and researchers use it in Figma."
              ],
              [
                "Easy to check",
                "people can see how an error is written without leaving their designs."
              ],
              [
                "Better placeholder text",
                "designers write it with clearer context."
              ],
              [
                "Less effort",
                "it streamlined how we work on error copy."
              ]
            ]
          },
          {
            "type": "p",
            "text": "The templates are a starting point, and a UX writer still reviews new copy."
          }
        ]
      }
    ]
  },
  {
    "slug": "copy-review-prototype",
    "back": {
      "href": "#/work/xsolla",
      "label": "Back to Xsolla"
    },
    "label": "Content Design / Design Tools",
    "title": "Reviewing copy inside prototypes",
    "company": "Xsolla",
    "subtitle": "Copy review prototype, a review tool that sits inside a prototype",
    "summary": "As our design work moved from Figma to prototypes, I created a tool for reviewing copy inside the prototype itself.",
    "meta": [
      [
        "Role",
        "UX Writer/Content Designer"
      ],
      [
        "My part",
        "Idea and build"
      ],
      [
        "Built with",
        "Claude, over several iterations"
      ],
      [
        "Where it runs",
        "Inside prototypes"
      ],
      [
        "Made for",
        "Content designers, designers, researchers and the wider team"
      ]
    ],
    "sections": [
      {
        "heading": "The problem",
        "blocks": [
          {
            "type": "p",
            "text": "Designers are moving from Figma to prototypes, and content designers are moving with them."
          },
          {
            "type": "p",
            "text": "In Figma, you can leave a comment on a screen and send a teammate the link. Reviewing copy in a prototype doesn’t work that way, so I wanted to give my team the same habit there."
          }
        ]
      },
      {
        "heading": "Comment on the screen",
        "blocks": [
          {
            "type": "p",
            "text": "The tool is embedded in the prototype and can be added to different ones. A reviewer can pin a comment to the screen they’re looking at."
          },
          {
            "type": "list",
            "items": [
              [
                "Comment",
                "ask a question about a line, where the line appears."
              ],
              [
                "Suggest",
                "show the current copy beside the new one, with the reason."
              ],
              [
                "Tag",
                "mention a teammate who needs to look."
              ],
              [
                "Agree",
                "mark a thread once the change is settled."
              ]
            ]
          },
          {
            "type": "images",
            "columns": 1,
            "images": [
              {
                "src": "assets/copy-review-threads.jpg",
                "alt": "A game shop prototype with comment pins, beside a panel of copy review threads showing suggested edits and an agreed one.",
                "width": 1200,
                "height": 710,
                "caption": "Comments and suggested edits beside the screen"
              }
            ]
          }
        ]
      },
      {
        "heading": "Letting people know",
        "blocks": [
          {
            "type": "p",
            "text": "Tags and replies are designed to reach people as Slack messages, with a link back to the thread, much like a Figma notification."
          },
          {
            "type": "images",
            "columns": 1,
            "images": [
              {
                "src": "assets/copy-review-notifications.jpg",
                "alt": "The Slack DMs tab in the copy review panel, listing messages about mentions, comments and agreed edits.",
                "width": 1200,
                "height": 710,
                "caption": "Slack messages for tags and replies"
              }
            ]
          }
        ]
      },
      {
        "heading": "From agreed edit to prototype",
        "blocks": [
          {
            "type": "p",
            "text": "Once an edit is agreed, it can be applied to the prototype without anyone retyping it."
          },
          {
            "type": "list",
            "items": [
              [
                "Check",
                "it confirms the prototype is up to date with the main version."
              ],
              [
                "Show",
                "the old copy, the new copy and the file it lives in."
              ],
              [
                "Warn",
                "it flags tests that still expect the old copy."
              ],
              [
                "Hold",
                "nothing is committed until the copy has had a UX check."
              ]
            ]
          },
          {
            "type": "images",
            "columns": 1,
            "images": [
              {
                "src": "assets/copy-review-apply.jpg",
                "alt": "A confirmation window showing one edit, from Game info to About, before it is applied.",
                "width": 1200,
                "height": 710,
                "caption": "Before applying"
              }
            ]
          },
          {
            "type": "h3",
            "text": "What happens after applying"
          },
          {
            "type": "p",
            "text": "The prototype shows the new copy straight away, and a message is set up to tell the teammate on the thread. The copy then goes through a UX check before it’s committed. If a test still expects the old wording, the tool has already flagged it, so it can be updated too."
          },
          {
            "type": "images",
            "columns": 1,
            "images": [
              {
                "src": "assets/copy-review-applied.jpg",
                "alt": "A confirmation that one edit was applied to the prototype.",
                "width": 1200,
                "height": 710,
                "caption": "After applying"
              }
            ]
          }
        ]
      },
      {
        "heading": "What it solves",
        "blocks": [
          {
            "type": "list",
            "items": [
              [
                "Feedback stays on the screen",
                "comments sit on the line they’re about."
              ],
              [
                "No retyping",
                "agreed copy goes straight into the prototype."
              ],
              [
                "A clear record",
                "each thread shows what changed, why and whether it was agreed."
              ],
              [
                "Fewer surprises",
                "old wording in tests is flagged before anything is committed."
              ],
              [
                "Copy still gets checked",
                "nothing is committed without a UX check."
              ]
            ]
          }
        ]
      }
    ]
  },
  {
    "slug": "super-app-backpack",
    "back": {
      "href": "#/work/xsolla",
      "label": "Back to Xsolla"
    },
    "label": "Content Design / UX Writing",
    "title": "Creating copy rules for the Super App and Backpack",
    "company": "Xsolla",
    "subtitle": "Turning copy decisions into guidelines that people and tools can check",
    "summary": "I created copy rules and guidelines for the Xsolla Super App and Backpack, then built them into our Claude skills and our UX writing machine on GitLab.",
    "meta": [
      [
        "Role",
        "UX Writer/Content Designer"
      ],
      [
        "My part",
        "Copy rules, guidelines and review process"
      ],
      [
        "Products",
        "Xsolla Super App and Backpack"
      ],
      [
        "Where the rules live",
        "Claude skills, our UXW machine on GitLab and the product prototypes"
      ]
    ],
    "sections": [
      {
        "heading": "Why rules",
        "blocks": [
          {
            "type": "p",
            "text": "Players meet sign-in, rewards, items and Gas fees across these two products. The same questions kept coming up: what to call something, how to punctuate it and how it should sound."
          },
          {
            "type": "p",
            "text": "Fixing one line at a time would not stop a problem coming back. A written rule would."
          }
        ]
      },
      {
        "heading": "How I created them",
        "blocks": [
          {
            "type": "table",
            "headers": [
              "Step",
              "What I did"
            ],
            "rows": [
              [
                "Review",
                "I went through the copy flow by flow, and audited sections that had never been reviewed."
              ],
              [
                "Spot patterns",
                "I looked for problems that repeated, not just single mistakes."
              ],
              [
                "Decide",
                "I made new calls where we had none, and applied our style guide where it already had an answer."
              ],
              [
                "Confirm",
                "I checked naming questions with the product owner."
              ],
              [
                "Record",
                "I logged decisions and exceptions, so settled questions aren’t raised again."
              ],
              [
                "Build in",
                "I added the rules to our Claude skills and UXW machine, so they apply while we write and when we check."
              ]
            ]
          }
        ]
      },
      {
        "heading": "What the guidelines cover",
        "blocks": [
          {
            "type": "list",
            "items": [
              [
                "Naming",
                "one name for each thing, and product names written the same way everywhere."
              ],
              [
                "Capitalisation",
                "sentence case for labels and headings, with product names kept as they are."
              ],
              [
                "Punctuation",
                "when a line takes a period and when it doesn’t."
              ],
              [
                "Tone",
                "clear and direct, with nothing that makes a safe action sound risky."
              ],
              [
                "Actions and errors",
                "buttons say what they do, and messages say what to do next."
              ],
              [
                "Small screens",
                "labels and list rows have to fit and still make sense on a phone."
              ]
            ]
          }
        ]
      },
      {
        "heading": "What makes a good rule",
        "blocks": [
          {
            "type": "list",
            "items": [
              [
                "It can be checked",
                "a person or a tool can tell whether a line follows it."
              ],
              [
                "It names its exceptions",
                "Backpack has its own list of words that are correct there, such as item and product names."
              ],
              [
                "It is tested on the screen",
                "copy that works in a document can still be cut off or contradict the screen around it."
              ],
              [
                "It can change",
                "when a product decision changes, the rule is updated and recorded."
              ]
            ]
          }
        ]
      },
      {
        "heading": "Built into our writing tools",
        "blocks": [
          {
            "type": "p",
            "text": "A guideline in a document only helps when someone remembers to open it. So these rules went into our Claude skills and our UXW machine on GitLab, to help us write better copy for both products."
          },
          {
            "type": "list",
            "items": [
              [
                "Writing",
                "the skills draft copy that follows the rules from the first line."
              ],
              [
                "Checking",
                "the same rules are used to review copy and suggest changes, with a reason for each."
              ],
              [
                "One shared source",
                "the guidelines live on GitLab, where they can be updated as decisions change."
              ],
              [
                "Product context",
                "each product keeps its own terms, so words that are right for it aren’t flagged."
              ],
              [
                "A writer still decides",
                "the tools give a strong starting point, and a UX writer reviews the copy."
              ]
            ]
          }
        ]
      },
      {
        "heading": "Keeping them in use",
        "blocks": [
          {
            "type": "list",
            "items": [
              [
                "One review format",
                "old copy, suggested copy and the reason, one row for each line."
              ],
              [
                "People and agents",
                "both check against the same rules."
              ],
              [
                "Real checks only",
                "when AI agents had marked files as passed without a proper check, I reviewed them again and caught a wrong reward value."
              ],
              [
                "One source",
                "Backpack copy sits in shared files, so a correction updates everywhere the line is used."
              ]
            ]
          }
        ]
      },
      {
        "heading": "What changed",
        "blocks": [
          {
            "type": "list",
            "items": [
              [
                "Rules where we write",
                "the guidelines are applied in our writing tools, not only stored in a document."
              ],
              [
                "Shared answers",
                "common naming and punctuation questions now have a written rule."
              ],
              [
                "Consistent names",
                "Gas reads as one product wherever players see it."
              ],
              [
                "Full visibility",
                "I cleared every untracked-copy warning in the Super App."
              ]
            ]
          }
        ]
      }
    ]
  },
  {
    slug: "xsolla",
    hub: true,
    thumbnail: "assets/xsolla-home-cover.jpg?v=2",
    title: "Content design at Xsolla",
    company: "Xsolla",
    summary: "I lead content design for multiple Xsolla products: Wallet and Money Account, Xsolla ID, Backpack and Xsolla Super App.",
    items: [
      { slug: "super-app-backpack", title: "Super App and Backpack", summary: "Creating copy rules for two products and building them into our writing tools.", image: "assets/super-app-backpack-cover.jpg?v=6", tags: ["UX Writing", "Guidelines", "Claude Skills"] },
      { slug: "xsolla-error-messages", title: "Error message plugin", summary: "Standardising how we write errors across B2B and B2C, from audit to Figma plugin.", image: "assets/xsolla-plugin-cover.jpg?v=2", tags: ["Content Systems", "Figma Plugin", "Error Messages"] },
      { slug: "copy-review-prototype", title: "Copy review prototype", summary: "Comment on copy, tag teammates and apply edits, all inside a prototype.", image: "assets/copy-review-cover.jpg", tags: ["Prototyping", "Design Tools", "Collaboration"] },
      { title: "Tone of voice" }
    ]
  },
  {
    slug: "fieldbase",
    label: "Content Strategy / Information Architecture",
    title: "Repositioning a business through content and information architecture",
    company: "Fieldbase",
    subtitle: "Fieldbase website rebuild",
    thumbnail: "assets/fieldbase-card.jpg",
    summary: "Transforming a maritime-focused website into an enterprise technology experience that reflects the company's evolving capabilities, serves diverse audiences and supports future growth.",
    stats: [
      ["50", "Pages of content developed"],
      ["25", "Sub-services organised around buyer intent"],
      ["30", "Live pages retaining my content contributions"]
    ],
    meta: [
      ["Role", "UX Writer/Content Designer"],
      ["Company", "Fieldbase"],
      ["Scope", "End-to-end website rebuild"],
      ["Live website", "fbase.co.uk", "https://fbase.co.uk/"],
      ["Disciplines", "Content Strategy · Information Architecture · Content Design · Tone of Voice · Content Governance"]
    ],
    liveUrl: "https://fbase.co.uk/",
    sections: [
      {
        heading: "Project overview",
        blocks: [
          { type: "p", text: "Fieldbase had evolved from a maritime solutions provider into a technology and infrastructure company delivering enterprise connectivity, maritime technology, power solutions and public-sector infrastructure." },
          { type: "p", text: "Its digital presence, however, had not evolved alongside the business." },
          { type: "p", text: "I led the content design workstream for the website rebuild, translating Fieldbase's expanded business capabilities into a clearer positioning, audience-led information architecture and scalable content framework." },
          { type: "p", text: "My responsibilities spanned content strategy, page architecture, tone of voice, technical content development and the creation of guidelines to support consistent implementation across the website." },
          { type: "h3", text: "The transformation" },
          { type: "images", columns: 2, images: [
            { src: "assets/fieldbase-before-home.jpg", alt: "Old Fieldbase homepage", caption: "Before", width: 1800, height: 1125 },
            { src: "assets/fieldbase-homepage.jpg?v=4", alt: "New Fieldbase homepage", caption: "After", width: 2000, height: 1250 }
          ] }
        ]
      },
      {
        heading: "The challenge",
        blocks: [
          { type: "h3", text: "A growing business with an outdated digital identity" },
          { type: "p", text: "The existing website positioned Fieldbase primarily as a maritime solutions provider, despite its expansion into enterprise connectivity, infrastructure and public-sector technology." },
          { type: "p", text: "Its homepage introduced the company as:" },
          { type: "quote", text: "“One-stop Maritime Solution Platform for All Your Maritime Related Needs.”" },
          { type: "p", text: "The information architecture was organised around internal product and service categories rather than the needs of prospective customers. This made it difficult for audiences outside the maritime sector to identify relevant solutions or understand the full breadth of Fieldbase's capabilities." },
          { type: "p", text: "Three fundamental content challenges emerged:" },
          { type: "list", items: [
            ["Positioning", "The website no longer reflected the company's business strategy or market capabilities."],
            ["Discoverability", "Product-led navigation required prospective customers to understand Fieldbase's offerings before identifying a relevant solution."],
            ["Consistency", "Promotional language, technical terminology and generic calls to action created an inconsistent experience across the website."]
          ] },
          { type: "p", text: "A visual redesign alone would not resolve these issues. The underlying content architecture and positioning needed to change." },
          { type: "h3", text: "The design question" },
          { type: "p", text: "How might we communicate Fieldbase's expanding capabilities in a way that helps diverse enterprise audiences understand the company's value, identify relevant solutions and confidently take the next step?" }
        ]
      },
      {
        heading: "Content strategy and information architecture",
        blocks: [
          { type: "h3", text: "Designing around customer needs, not internal categories" },
          { type: "p", text: "Before developing page-level content, I established a strategic framework defining the purpose, intended audience, information needs and conversion objective of each page." },
          { type: "p", text: "This shifted the website from a catalogue of products and services towards an experience organised around customer problems and business outcomes." },
          { type: "h3", text: "Restructuring the offering" },
          { type: "p", text: "I organised Fieldbase's capabilities into five overarching solution areas, and within them mapped 25 sub-services according to their relevance to customer needs." },
          { type: "tree", caption: "Simplified representation of the solution hierarchy", groups: [
            ["Enterprise Connectivity", ["Starlink Enterprise (L2 / L3)", "Managed Starlink", "Corporate Internet Access", "Last-Mile & Hybrid Connectivity", "Layer-2 / Private Circuits", "Data Centre Interconnect"]],
            ["Maritime & Offshore", ["Maritime LEO / VSAT", "Crew Welfare & Managed Bandwidth", "Navigation & Bridge Systems", "GMDSS & Safety Systems", "Radar, ECDIS, AIS & Sensors", "Planned Maintenance Systems", "Offshore Oil & Gas Connectivity"]],
            ["Infrastructure & Integration", ["Private LTE / 4G / 5G", "Solar & Hybrid Power", "Power & Connectivity Cabinets", "Remote Monitoring", "Industrial Automation"]],
            ["Public Sector & Social Impact", ["Community Wi-Fi & Digital Hubs", "Rural Electrification & Connectivity", "Telemedicine Connectivity", "Education & Digital Literacy"]],
            ["Project Delivery & Support", ["Design, Build & Commissioning", "24/7 NOC & Field Support", "Network & Infrastructure Advisory"]]
          ] },
          { type: "p", text: "For example, rather than presenting maritime technologies as disconnected products, the new structure grouped capabilities around connectivity, safety and compliance, and vessel operations." },
          { type: "p", text: "This gave prospective customers a clearer path from their operational challenges to the solutions Fieldbase could provide." },
          { type: "h3", text: "Creating industry-specific entry points" },
          { type: "p", text: "Fieldbase serves audiences with distinct operational priorities, technical requirements and purchasing considerations." },
          { type: "p", text: "To accommodate these differences, I introduced an industry-led content layer covering banking and financial services, oil and gas, maritime, government and construction." },
          { type: "p", text: "Each industry page connects sector-specific challenges to relevant Fieldbase capabilities, allowing customers to explore solutions through the context of their own business." },
          { type: "p", text: "The objective was to create meaningful relationships between industries, services and products rather than simply listing everything Fieldbase offers." },
          { type: "h3", text: "From product-led to audience-led" },
          { type: "table", headers: ["Previous experience", "Redesigned experience"], rows: [
            ["Maritime-focused positioning", "Broader enterprise and infrastructure positioning"],
            ["Navigation organised around products and services", "Navigation organised around solutions and industries"],
            ["Limited sector-specific messaging", "Dedicated industry experiences"],
            ["Generic calls to action", "Contextual, intent-driven calls to action"],
            ["Disconnected product categories", "Products positioned within a connected service ecosystem"]
          ] }
        ]
      },
      {
        heading: "Designing a scalable content framework",
        blocks: [
          { type: "h3", text: "Establishing structure before writing" },
          { type: "p", text: "With a website of this scale, consistency could not depend on reviewing every page individually." },
          { type: "p", text: "I developed reusable content models that defined how information should be structured, prioritised and presented across different page types." },
          { type: "p", text: "Each model established a predictable information hierarchy while allowing enough flexibility to accommodate different services and audiences." },
          { type: "models", models: [
            ["Service pages", ["Service positioning and value proposition", "Service overview", "How the solution works", "Benefits and business outcomes", "Relevant applications and use cases", "Deployment considerations", "Contextual call to action"]],
            ["Industry pages", ["Industry context", "Sector-specific challenges", "Relevant solutions", "Supporting capabilities and value", "Conversion pathway"]],
            ["Product pages", ["Product positioning", "Core capabilities", "Customer value", "Relationship to relevant services", "Next steps"]]
          ] },
          { type: "p", text: "These frameworks helped establish a consistent reading experience across the website while creating a foundation for future content development." },
          { type: "p", text: "Rather than treating every page as an isolated deliverable, I designed a content system that could accommodate new services, products and industries as the business evolved." }
        ]
      },
      {
        heading: "Defining the brand voice",
        blocks: [
          { type: "h3", text: "Balancing technical credibility with accessibility" },
          { type: "p", text: "Fieldbase communicates with both commercial decision-makers and technical specialists. Its content needed to demonstrate technical credibility without creating unnecessary barriers for non-specialist audiences." },
          { type: "p", text: "I defined three core voice principles:" },
          { type: "list", items: [
            ["Technical but accessible", "Communicate complex capabilities accurately, using language that supports understanding without oversimplifying the technology."],
            ["Solution-oriented", "Lead with customer challenges and business outcomes rather than product specifications or promotional claims."],
            ["Realistic and grounded", "Build credibility through specific, substantiated information rather than exaggerated promises or marketing language."]
          ] },
          { type: "p", text: "I translated these principles into practical writing guidelines covering information hierarchy, terminology, sentence structure, headings, calls to action and interface content." },
          { type: "h3", text: "Applying the voice across touchpoints" },
          { type: "table", headers: ["Content element", "Recommended approach", "Avoid"], rows: [
            ["Headline", "Infrastructure that works when the grid doesn't", "Are you struggling with power and connectivity?"],
            ["Headline", "Enterprise connectivity that doesn't compromise", "Need better connectivity?"],
            ["Call to action", "Request a network assessment", "Learn more"],
            ["Call to action", "Talk to our team", "Submit"],
            ["Form validation", "Please enter a valid email address", "Invalid input"]
          ] },
          { type: "p", text: "The objective was to make the experience informative, credible and actionable while maintaining a recognisable voice across different content types." }
        ]
      },
      {
        heading: "Translating technical complexity into customer value",
        blocks: [
          { type: "h3", text: "Content as a decision-making tool" },
          { type: "p", text: "I developed content for 50 pages across the homepage, solution overviews, technical services, software products, industries and company information." },
          { type: "p", text: "The challenge extended beyond simplifying technical terminology. The content needed to help prospective customers understand how complex technologies related to their operational needs and purchasing decisions." },
          { type: "h3", text: "Starlink Enterprise: supporting informed decisions" },
          { type: "p", text: "Fieldbase's Starlink Enterprise offering includes Layer 2 and Layer 3 connectivity solutions, each addressing different networking requirements." },
          { type: "p", text: "Rather than presenting technical specifications in isolation, I structured the content around performance, security, integration and practical deployment considerations." },
          { type: "p", text: "I also introduced comparative content to help prospective customers understand the differences between the two solutions before engaging with the sales team." },
          { type: "intent", text: "Reduce ambiguity and support informed evaluation of technically complex services." },
          { type: "images", columns: 2, images: [
            { src: "assets/fieldbase-l2-hero.jpg", alt: "Starlink Enterprise service page", caption: "Service page", width: 1800, height: 1125 },
            { src: "assets/fieldbase-l2-compare.jpg", alt: "Layer 2 versus Layer 3 comparison", caption: "Layer 2 versus Layer 3", width: 1600, height: 911 }
          ] },
          { type: "images", columns: 1, images: [
            { src: "assets/fieldbase-l2-how.jpg", alt: "Starlink Enterprise benefits and how it works", caption: "Benefits and how it works", width: 1600, height: 1852 }
          ] },
          { type: "h3", text: "Crew Welfare: leading with the human problem" },
          { type: "p", text: "Connectivity at sea is not exclusively a technical requirement. It also influences crew welfare, communication and everyday life onboard vessels." },
          { type: "p", text: "I positioned the Crew Welfare and Managed Bandwidth service around the realities of life at sea before introducing the technology that supports it." },
          { type: "p", text: "This shifted the narrative from selling bandwidth to communicating its human and operational value." },
          { type: "intent", text: "Connect technical capabilities to meaningful customer and end-user outcomes." },
          { type: "images", columns: 2, images: [
            { src: "assets/fieldbase-crew-hero.jpg", alt: "Crew Welfare and Managed Bandwidth page", caption: "Page introduction", width: 1800, height: 1125 },
            { src: "assets/fieldbase-crew.jpg", alt: "The crew welfare challenge section", caption: "The crew's problem first", width: 1600, height: 1711 }
          ] },
          { type: "h3", text: "Banking and Financial Services: designing for industry context" },
          { type: "p", text: "For financial institutions, connectivity must support operational continuity, security and distributed infrastructure." },
          { type: "p", text: "I structured the industry page around these sector-specific challenges, connecting them to relevant Fieldbase solutions rather than requiring visitors to navigate individual service categories independently." },
          { type: "intent", text: "Improve the relevance and discoverability of services through industry-specific context." },
          { type: "images", columns: 2, images: [
            { src: "assets/fieldbase-banking-hero.jpg", alt: "Banking and Financial Services page", caption: "Industry page", width: 1800, height: 1125 },
            { src: "assets/fieldbase-banking.jpg", alt: "Banking challenges and solutions", caption: "Challenges and solutions", width: 1600, height: 1726 }
          ] },
          { type: "h3", text: "Setting clear expectations" },
          { type: "p", text: "Where necessary, I explicitly defined the boundaries of Fieldbase's services." },
          { type: "p", text: "For example, the telemedicine content distinguishes between providing clinical services and providing the connectivity infrastructure that enables those services." },
          { type: "p", text: "This approach prioritised transparency, helping prospective customers understand both the company's capabilities and the limits of its offering." }
        ]
      },
      {
        heading: "Cross-functional collaboration and technical validation",
        blocks: [
          { type: "h3", text: "Building credibility through subject-matter expertise" },
          { type: "p", text: "Given the technical nature of Fieldbase's services, accuracy was a critical content requirement." },
          { type: "p", text: "I collaborated with technical leads and business stakeholders to validate service descriptions, deployment processes, infrastructure capabilities and performance-related claims." },
          { type: "p", text: "I used shared working documents to surface information gaps, flag assumptions and request clarification where technical details required specialist input." },
          { type: "p", text: "Where supporting evidence was unavailable, I used placeholders rather than introducing unverified claims. This included customer figures, geographic coverage and infrastructure statistics, which were subsequently supplied by the business." },
          { type: "p", text: "Technical stakeholders also contributed additional details, including equipment specifications, network configurations and deployment information." },
          { type: "p", text: "This collaborative approach ensured that content decisions balanced accessibility, commercial relevance and technical accuracy." }
        ]
      },
      {
        heading: "Content governance and implementation",
        blocks: [
          { type: "h3", text: "Designing for consistency beyond the initial launch" },
          { type: "p", text: "A website rebuild is not a one-time content exercise. New services, products and business priorities will continue to emerge." },
          { type: "p", text: "To support ongoing content development, I created guidelines that enabled designers and other contributors to apply the established content principles independently." },
          { type: "p", text: "The framework covered:" },
          { type: "list", items: [
            ["Information hierarchy", "Prioritise what customers need to understand before introducing supporting detail."],
            ["Outcome-led messaging", "Communicate the problem and customer value before describing technical features."],
            ["Modular content", "Structure pages using reusable content blocks that can be updated independently."],
            ["Action-oriented language", "Use specific calls to action that communicate what happens next."],
            ["Interface consistency", "Establish conventions for headings, buttons, capitalisation and form validation."],
            ["Content quality", "Apply a pre-publication checklist to assess clarity, relevance, accuracy and consistency."]
          ] },
          { type: "p", text: "I also developed a condensed reference guide for designers, supporting the translation of content strategy into interface-level decisions." },
          { type: "p", text: "The intention was to reduce dependency on individual content reviews and establish a shared foundation for future website development." }
        ]
      },
      {
        heading: "Outcome and impact",
        blocks: [
          { type: "h3", text: "A content foundation that extends beyond the rebuild" },
          { type: "p", text: "The redesigned Fieldbase website is live, reflecting the information architecture, positioning and content frameworks established during the project." },
          { type: "h4", text: "Business positioning" },
          { type: "p", text: "The website now communicates Fieldbase's broader enterprise, maritime and infrastructure capabilities rather than presenting the company primarily as a maritime solutions provider." },
          { type: "h4", text: "Information architecture" },
          { type: "p", text: "The live navigation and service hierarchy reflect the proposed solution-led and industry-led structure, creating clearer pathways between customer needs and relevant capabilities." },
          { type: "images", columns: 1, images: [
            { src: "assets/fieldbase-sitemap.jpg", alt: "Live Fieldbase sitemap", caption: "The live sitemap", width: 1500, height: 1465 }
          ] },
          { type: "h4", text: "Content implementation" },
          { type: "p", text: "My content contributions remain across 30 live pages, including enterprise connectivity, maritime and infrastructure services, alongside the original industry pages." },
          { type: "h4", text: "Framework adoption" },
          { type: "p", text: "Two industry pages, NGOs and Utilities, were introduced after my initial drafts and follow the same content model I established." },
          { type: "p", text: "This provides tangible evidence that the framework could accommodate new content beyond the original project scope." },
          { type: "h4", text: "Cross-functional ownership" },
          { type: "p", text: "Technical specialists and business stakeholders continued to refine the content, incorporating updated product information, technical specifications and evolving business priorities." },
          { type: "p", text: "A comparison of my original drafts with the live website in November 2026 showed that approximately half of the original sentences remained unchanged." },
          { type: "p", text: "The enduring contribution, however, extends beyond individual copy. It is the content architecture, reusable frameworks and strategic principles that continue to shape the website." }
        ]
      }
    ]
  }
];

const featuredProjects = [
  {
    slug: "fieldbase",
    title: "Fieldbase",
    summary: "Redesigning Fieldbase’s digital presence through content strategy, information architecture and website content design.",
    tags: ["B2B", "Website", "Content Strategy"]
  },
  {
    slug: "xsolla",
    title: "Xsolla",
    summary: "Leading content design for Wallet, Xsolla ID, Backpack and Super App.",
    tags: ["Fintech", "Gaming", "Content Systems"]
  },
  {
    slug: "quality",
    title: "Quality",
    summary: "Case study coming soon.",
    tags: ["SaaS", "Product Content"]
  }
];

const externalWork = [
  {
    label: "Public UX case study",
    title: "X/Twitter archive feature case study",
    summary:
      "A public UX case study exploring an archive feature concept for X/Twitter, showing product thinking, user flow exploration, and design rationale.",
    href: "https://medium.com/design-bootcamp/ux-case-study-x-formerlytwitter-archive-feature-594e54337fc0",
    image: "assets/design-portfolio-twitter-archive.png?v=2"
  },
  {
    label: "Design exploration",
    title: "Admin dashboard exploration",
    summary:
      "A visual design exploration for an admin dashboard experience.",
    href: "https://www.behance.net/gallery/178550013/Admin-Dashboard-Exploration/modules/1008463495",
    image: "assets/design-portfolio-admin-dashboard.png?v=2"
  },
  {
    label: "Design exploration",
    title: "Task management dashboard",
    summary:
      "A dashboard exploration focused on a task-management message section.",
    href: "https://www.behance.net/gallery/161787285/Task-Management-Dashboard",
    image: "assets/design-portfolio-task-management.png?v=2"
  },
  {
    label: "Design exploration",
    title: "Finance mobile application",
    summary:
      "A mobile app exploration for a finance and budgeting product experience.",
    href: "https://www.behance.net/gallery/152003771/Finance-Mobile-Application",
    image: "assets/design-portfolio-finance-mobile.png?v=2"
  }
];

const managerFeedback = [
  {
    label: "Manager feedback",
    quote:
      "You go deep into the details, gain facts and opinions before making a final decision about your copy.",
    name: "Svetlana",
    image: "assets/manager-feedback-detail-work.jpg",
    width: 1200,
    height: 1075,
    alt: "Manager feedback screenshot about going deep into details before making copy decisions."
  },
  {
    quote:
      "You’ve been a big help with copy across the product and the quality is consistently high. What I appreciate most is how easy you are to work with: you’re always open to a quick sync when a question or a tricky edge case comes up, which lets us resolve things fast instead of letting them drag on in threads.",
    name: "Ivan"
  },
  {
    label: "Performance feedback",
    quote:
      "She exhibits a commitment to thorough research, gathering comprehensive information and diverse perspectives.",
    name: "Svetlana",
    image: "assets/manager-feedback-performance.jpg",
    width: 1046,
    height: 1200,
    alt: "Performance feedback screenshot about research, collaboration, and knowledge-sharing."
  }
];

const industries = ["Fintech", "Gaming", "B2C / B2B", "AI-Assisted Workflows"];

const skillGroups = [
  {
    title: "Content design",
    items: ["Design and research", "Content strategy", "Information architecture", "Content systems and guidelines", "Localization"]
  },
  {
    title: "AI and tools",
    items: ["Context engineering", "Building AI skills for UX writing review", "Rapid prototyping", "GitLab and GitHub"]
  }
];

const app = document.querySelector("#app");

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function highlightLastWord(text) {
  const trimmed = text.trim();
  const match = trimmed.match(/^(.*\s)(\S+?)([.?!]?)$/);
  if (!match) return escapeHtml(trimmed);
  const [, before, word, punct] = match;
  return `${escapeHtml(before)}<span class="highlight">${escapeHtml(word)}</span>${escapeHtml(punct)}`;
}

function marker(label) {
  return `<h2 class="marker">${escapeHtml(label)}</h2>`;
}

function getProjectImage(project) {
  if (project.artifact) return project.artifact;
  if (project.artifacts && project.artifacts.length) return project.artifacts[project.artifacts.length - 1].src;
  if (project.thumbnail) return project.thumbnail;
  return "";
}

function workCard(project) {
  const detail = projects.find((item) => item.slug === project.slug);
  const card = featuredProjects.find((item) => item.slug === project.slug) || project;
  const image = detail ? getProjectImage(detail) : "";
  const tile = image
    ? `<div class="work-tile"><img src="${image}" alt="" loading="lazy"></div>`
    : `<div class="work-tile"><span>Visual coming soon</span></div>`;
  const tags = (card.tags || card.skills || []).slice(0, 3);
  const inner = `${tile}
    <div class="work-meta">
      <h3>${escapeHtml(card.title)}</h3>
      <p>${escapeHtml(card.summary)}</p>
      <ul class="work-tags">${tags.map((tag) => `<li>${escapeHtml(tag)}</li>`).join("")}</ul>
      ${detail ? `<span class="work-link">View case study <span aria-hidden="true">→</span></span>` : ""}
    </div>`;
  return detail
    ? `<a class="work-card reveal" href="#/work/${project.slug}">${inner}</a>`
    : `<div class="work-card is-soon reveal">${inner}</div>`;
}

function rowItem({ href, image, title, text, external, video }) {
  const inner = `
    <span class="row-tile">${image ? `<img src="${image}" alt="" loading="lazy">` : `<span aria-hidden="true">${escapeHtml(title.charAt(0))}</span>`}</span>
    <span class="row-copy"><span class="row-title">${escapeHtml(title)}</span><span class="row-text">${escapeHtml(text)}</span></span>
    ${href ? `<span class="row-arrow" aria-hidden="true">↗</span>` : ""}`;
  return href
    ? `<a class="row-item${video ? " is-video" : ""} reveal" href="${href}"${external ? ` target="_blank" rel="noreferrer"` : ""}>${inner}</a>`
    : `<div class="row-item reveal">${inner}</div>`;
}

function portfolioRows() {
  return externalWork.map((item) => rowItem({ href: item.href, image: item.image, title: item.title, text: item.summary, external: true })).join("");
}

function workBlock() {
  return `<div class="work-grid">${featuredProjects.map(workCard).join("")}</div>`;
}

function renderHome() {
  document.title = "Esther Johnson | Content Designer & UX Writer";
  const feedback = managerFeedback.map((item) => rowItem({ href: item.image, image: item.image, title: item.name, text: `“${item.quote}”`, external: true })).join("");

  app.innerHTML = `
    <section class="page intro">
      <img class="intro-avatar" src="assets/esther-johnson-portrait-2.jpg" alt="Esther Johnson">
      <p class="intro-greeting">Hey! I'm Esther, a content designer and UX writer.</p>
      <h1 class="intro-title">I design the language behind digital products.</h1>
      <p>I'm a content designer working at the intersection of language, design and technology. I simplify complex experiences, build scalable content systems and explore how AI can shape the way we design and deliver content.</p>
      <p>My work spans consumer and enterprise products, with experience across gaming, fintech and technology.</p>
      <p>Outside of work, you'll find me on a tennis court, out on a run or discovering new music. I also run <a href="https://www.instagram.com/theorphansanctuary" target="_blank" rel="noreferrer">TheOrphanSanctuary</a>, an initiative creating safe spaces for people navigating grief and loss.</p>
      <div class="intro-links">
        <a href="mailto:helloestherjohnson@gmail.com">Email me <span aria-hidden="true">↗</span></a>
        <a href="https://www.linkedin.com/in/estherjohnson28/" target="_blank" rel="noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
      </div>
    </section>

    <section class="page block selected-work">
      ${marker("Selected work")}
      ${workBlock()}
    </section>

    <section class="page block">
      ${marker("Skills")}
      <div class="skills-grid">
        ${skillGroups.map((group) => `<div class="skills-group reveal"><h3>${escapeHtml(group.title)}</h3><ul>${group.items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul></div>`).join("")}
      </div>
    </section>

    <section class="page block">
      ${marker("Design portfolio")}
      <div class="row-list">${portfolioRows()}</div>
    </section>

    <section class="page block">
      ${marker("Feedback")}
      <div class="carousel reveal">
        <button class="carousel-arrow is-prev" type="button" aria-label="Previous feedback">←</button>
        <div class="carousel-track">${feedback}</div>
        <button class="carousel-arrow is-next" type="button" aria-label="Next feedback">→</button>
      </div>
    </section>

    <section class="page block">
      ${marker("Outside work")}
      <div class="row-list slide-list">
        ${rowItem({ href: "https://www.instagram.com/theorphansanctuary", external: true, image: "assets/orphan-sanctuary-logo.png", title: "TheOrphanSanctuary", text: "An NGO creating safe spaces for anyone grieving or who has lost a loved one." })}
        ${rowItem({ href: "#/about", image: "assets/outside-work-tennis.jpg", title: "Life away from the screen", text: "Running, tennis, and a good playlist." })}
      </div>
    </section>

    <section class="page block">
      ${marker("This video altered my brain as a human")}
      <div class="row-list">
        ${rowItem({ href: "https://youtu.be/21j_OCNLuYg", external: true, video: true, image: "https://i.ytimg.com/vi/21j_OCNLuYg/hqdefault.jpg", title: "Life is easy. Why do we make it so hard?", text: "Jon Jandai at TEDx" })}
      </div>
    </section>
  `;
}

function renderWork() {
  document.title = "Work | Esther Johnson";
  app.innerHTML = `
    <section class="page">
      <h1>Content design, strategy and systems for digital products.</h1>
      <p class="lede">Case studies on how I structure information, set content standards and build the tools that help teams apply them.</p>
    </section>

    <section class="page block">
      ${marker("My work")}
      ${workBlock()}
    </section>

    <section class="page block">
      ${marker("Design portfolio")}
      <div class="row-list">${portfolioRows()}</div>
    </section>
  `;
}

function renderAbout() {
  document.title = "About | Esther Johnson";
  app.innerHTML = `
    <section class="page about-hero">
      <p class="kicker">About</p>
      <h1>${highlightLastWord("I design content that makes products more approachable.")}</h1>
      <p class="lede">I'm Esther Johnson, a Content Designer and UX Writer who helps bridge the gap between users and digital experiences, one word at a time. I work across fintech, gaming, and B2C/B2B product surfaces.</p>
    </section>

    <section class="page section reveal">
      ${marker("What I do")}
      <div class="split about-split">
        <div class="text-stack">
          <p>My work sits between content strategy, UX writing, product design, and research. I have written and improved microcopy for B2C and B2B products, simplified complex workflows, supported tone-of-voice systems, shaped information architecture, and partnered with designers, product managers, researchers, engineers, and stakeholders to make product experiences clearer.</p>
          <p>Users are at the center of how I think about design. Whether I'm writing microcopy, shaping a content system, or improving a product flow, I care about helping people understand what is happening, what to do next, and why it matters.</p>
          <p>Before focusing deeply on UX writing, I worked in content strategy, where I learned how much structure, timing, audience insight, and brand consistency shape the way people understand information. That foundation still informs how I approach product content today.</p>
          <div class="actions">
            <a class="text-link" href="mailto:helloestherjohnson@gmail.com">Work with me</a>
            <a class="text-link" href="#/work">View work</a>
          </div>
        </div>
        <figure class="about-photo-large">
          <img src="assets/esther-johnson-portrait-2.jpg" alt="Portrait of Esther Johnson." loading="lazy">
        </figure>
      </div>
    </section>

    <section class="page section reveal">
      ${marker("Outside work")}
      <div class="split outside-split">
        <div class="text-stack">
          <h2>Life outside<br>work.</h2>
          <p>I run, play tennis, and I'm rarely without a good playlist.</p>
          <p>I also run <a href="https://www.instagram.com/theorphansanctuary" target="_blank" rel="noreferrer">TheOrphanSanctuary</a>, an NGO creating safe spaces for anyone currently grieving or who has lost a loved one.</p>
        </div>
        <div class="outside-work-grid">
          <figure class="outside-work-photo"><img src="assets/outside-work-tennis.jpg" alt="Esther playing tennis." loading="lazy"></figure>
          <figure class="outside-work-photo"><img src="assets/outside-work-2.jpg" alt="Esther outdoors." loading="lazy"></figure>
        </div>
      </div>
    </section>
  `;
}

function renderAIPractice() {
  document.title = "AI Practice | Esther Johnson";
  app.innerHTML = `
    <section class="page">
      <p class="kicker">AI Practice</p>
      <h1>${highlightLastWord("AI for content design, not content shortcuts.")}</h1>
      <p class="lede">I use AI to support content judgment, not replace it. My AI work focuses on helping teams apply UX writing standards, review product language, speed up content operations, and make clearer decisions inside the tools they already use.</p>
      <div class="split section">
        <div>
          <h2>Principles</h2>
        </div>
        <ul class="principles">
          <li>Start with clear content standards before asking AI to review or generate copy.</li>
          <li>Keep humans responsible for final content decisions.</li>
          <li>Use AI to support review, consistency, and scale.</li>
          <li>Check AI outputs against product context, user needs, tone, and risk.</li>
          <li>Treat sensitive, legal, financial, and trust-related content with extra care.</li>
        </ul>
      </div>
      <div class="section">
        ${workCard(projects.find((project) => project.slug === "ai-content-validator"))}
      </div>
    </section>
  `;
}

function hubCard({ slug, title, summary, image, tags }) {
  if (!slug) {
    return `<div class="hub-card is-soon reveal">
      <span class="hub-pill">Coming soon</span>
      <h2>${escapeHtml(title)}</h2>
    </div>`;
  }
  return `<a class="hub-card is-feature reveal" href="#/work/${slug}">
    <img src="${image}" alt="" width="1600" height="900">
    <div class="hub-body">
      <div>
        <h2>${escapeHtml(title)}</h2>
        <p>${escapeHtml(summary)}</p>
        <ul class="work-tags">${tags.map((tag) => `<li>${escapeHtml(tag)}</li>`).join("")}</ul>
      </div>
      <span class="work-link">View project <span aria-hidden="true">→</span></span>
    </div>
  </a>`;
}

// A company page: one card for each project, instead of everything on one page
function renderHub(project) {
  app.innerHTML = `
    <section class="page project-hero hub-head">
      <a class="back-link" href="#/work">Back to work</a>
      <h1>${highlightLastWord(project.title)}</h1>
      <p class="lede">${escapeHtml(project.summary)}</p>
    </section>
    <section class="page hub-projects">
      <div class="hub-list">${project.items.map(hubCard).join("")}</div>
    </section>
  `;
}

function renderProject(slug) {
  const project = projects.find((item) => item.slug === slug);
  if (!project) {
    renderNotFound();
    return;
  }

  document.title = `${project.title} | Esther Johnson`;
  if (project.hub) {
    renderHub(project);
    return;
  }
  const back = project.back || { href: "#/work", label: "Back to work" };
  app.innerHTML = `
    <section class="page project-hero">
      <a class="back-link" href="${back.href}">${escapeHtml(back.label)}</a>
      <div class="breadcrumb">${[project.label, project.stats ? "" : project.company, project.back ? "" : project.type].filter(Boolean).map(escapeHtml).join(" <span>&middot;</span> ")}</div>
      <h1>${highlightLastWord(project.title)}</h1>
      ${project.subtitle ? `<p class="case-subtitle">${escapeHtml(project.subtitle)}</p>` : ""}
      <p class="lede">${escapeHtml(project.summary)}</p>
      ${project.liveUrl ? `<a class="text-link" href="${project.liveUrl}" target="_blank" rel="noreferrer">View live website ↗</a>` : ""}
    </section>
    <section class="page project-layout">
      ${project.stats ? `<dl class="case-stats">${project.stats.map(([value, label]) => `<div><dt>${escapeHtml(value)}</dt><dd>${escapeHtml(label)}</dd></div>`).join("")}</dl>` : ""}
      ${project.artifacts ? artifactGrid(project.artifacts) : ""}
      ${project.artifact ? `<figure class="artifact"><img src="${project.artifact}" alt="${escapeHtml(project.artifactAlt)}" width="${project.artifactWidth}" height="${project.artifactHeight}" loading="lazy"></figure>` : ""}

      <div class="meta-list">
        ${project.meta ? project.meta.map(([label, value, href]) => metaRow(label, href ? `<a href="${href}" target="_blank" rel="noreferrer">${escapeHtml(value)}</a>` : escapeHtml(value))).join("") : `
        ${metaRow("Role", escapeHtml(project.role))}
        ${metaRow("Company", escapeHtml(project.company))}
        ${metaRow("Type", escapeHtml(project.type))}
        ${metaRow("Context", escapeHtml(project.context))}
        ${project.skills && project.skills.length ? metaRow("Skills applied", project.skills.map((skill) => `<span class="tag-pill">${escapeHtml(skill)}</span>`).join("")) : ""}
        `}
      </div>

      ${project.problem ? `
      <div class="summary-block">
        <div class="summary-row"><span class="summary-label">Problem</span><p>${escapeHtml(project.problem)}</p></div>
        <div class="summary-row"><span class="summary-label">What I Did</span><p>${escapeHtml(project.whatIDid)}</p></div>
        <div class="summary-row"><span class="summary-label">Result</span><p>${escapeHtml(project.result)}</p></div>
      </div>
      ` : ""}

      <article class="project-body">
        ${project.sections.map((section, index) => sectionTemplate(section, index, project)).join("")}
      </article>
    </section>
  `;
}

function metaRow(label, value) {
  return `<div class="meta-row"><span class="meta-label">${escapeHtml(label)}</span><span class="meta-value">${value}</span></div>`;
}

function artifactGrid(artifacts) {
  return `
    <div class="artifact-grid">
      ${artifacts.map((artifact) => `<figure class="artifact"><img src="${artifact.src}" alt="${escapeHtml(artifact.alt)}" width="${artifact.width}" height="${artifact.height}" loading="lazy"></figure>`).join("")}
    </div>
  `;
}

function blockTemplate(block) {
  const esc = escapeHtml;
  switch (block.type) {
    case "p": return `<p>${esc(block.text)}</p>`;
    case "h3": return `<h3>${esc(block.text)}</h3>`;
    case "h4": return `<h4>${esc(block.text)}</h4>`;
    case "quote": return `<blockquote class="pull-quote">${esc(block.text)}</blockquote>`;
    case "intent": return `<p class="design-intent"><strong>Design intent:</strong> ${esc(block.text)}</p>`;
    case "list": return `<ul>${block.items.map(([term, text]) => `<li><strong>${esc(term)}:</strong> ${esc(text)}</li>`).join("")}</ul>`;
    case "table": return tableTemplate(block);
    case "images": return sectionShots(block.images, block.columns);
    case "tree": return `
      <figure class="solution-tree">
        <div class="solution-groups">
          ${block.groups.map(([name, items]) => `<div class="solution-group"><h4>${esc(name)}</h4><ul>${items.map((item) => `<li>${esc(item)}</li>`).join("")}</ul></div>`).join("")}
        </div>
        <figcaption>${esc(block.caption)}</figcaption>
      </figure>`;
    case "models": return `
      <div class="content-models">
        ${block.models.map(([name, steps]) => `<div class="content-model"><h4>${esc(name)}</h4><ol>${steps.map((step) => `<li>${esc(step)}</li>`).join("")}</ol></div>`).join("")}
      </div>`;
    default: return "";
  }
}

function sectionTemplate(section, index, project) {
  const blocks = section.blocks ? section.blocks.map(blockTemplate).join("") : "";
  const body = section.body ? section.body.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("") : "";
  const list = section.list ? `<ul>${section.list.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>` : "";
  const images = section.images ? sectionShots(section.images) : "";
  const table = section.table ? tableTemplate(section.table) : "";
  const shipped = section.shipped ? shippedListTemplate(section.shipped) : "";
  const quote = index === 0 && project.pullQuote ? `<blockquote class="pull-quote">${escapeHtml(project.pullQuote)}</blockquote>` : "";

  return `
    <section class="project-section">
      <h2>${escapeHtml(section.heading)}</h2>
      ${blocks}
      ${body}
      ${list}
      ${images}
      ${table}
      ${shipped}
      ${quote}
    </section>
  `;
}

function sectionShots(images, columns) {
  return `
    <div class="section-shots${(columns || images.length) > 1 ? " section-shots-grid" : ""}">
      ${images.map((image) => `
        <figure class="section-shot">
          <a href="${image.src}" target="_blank" rel="noreferrer" aria-label="Open full-size image: ${escapeHtml(image.alt)}"><img src="${image.src}" alt="${escapeHtml(image.alt)}" width="${image.width}" height="${image.height}" loading="lazy"></a>
          <figcaption>${escapeHtml(image.caption)}</figcaption>
        </figure>`).join("")}
    </div>
  `;
}

function shippedListTemplate(items) {
  return `
    <ul class="shipped-list">
      ${items.map((item) => `<li><span class="check">✓</span><span>${escapeHtml(item)}</span></li>`).join("")}
    </ul>
  `;
}

function tableTemplate(table) {
  return `
    <div class="table-wrap">
      <table>
        <thead>
          <tr>${table.headers.map((header) => `<th>${escapeHtml(header)}</th>`).join("")}</tr>
        </thead>
        <tbody>
          ${table.rows.map((row) => `<tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join("")}</tr>`).join("")}
        </tbody>
      </table>
    </div>
  `;
}

function renderNotFound() {
  document.title = "Page not found | Esther Johnson";
  app.innerHTML = `
    <section class="page">
      <p class="kicker">Not found</p>
      <h1>This page is not available.</h1>
      <p class="lede">The work may have moved, or the link may be incorrect.</p>
      <a class="button" href="#/">Go home</a>
    </section>
  `;
}

function updateNavActive(path) {
  const effective = path.startsWith("/work/") ? "/work" : path;
  document.querySelectorAll(".nav a[data-route]").forEach((link) => {
    link.classList.toggle("active", link.dataset.route === effective);
  });
}

function route() {
  const hash = window.location.hash || "#/";
  const path = hash.replace(/^#/, "");
  app.focus({ preventScroll: true });
  window.scrollTo(0, 0);
  updateNavActive(path);
  document.body.dataset.page = path === "/" || path === "" ? "home" : "inner";

  if (path === "/" || path === "") renderHome();
  else if (path === "/work") renderWork();
  else if (path === "/about") renderAbout();
  else if (path === "/ai-practice") renderAIPractice();
  else if (path.startsWith("/work/")) renderProject(path.split("/").pop());
  else renderNotFound();

  requestAnimationFrame(() => {
    setupCarousels();
    setupReveal();
  });
}

function setupCarousels() {
  document.querySelectorAll(".carousel").forEach((carousel) => {
    const track = carousel.querySelector(".carousel-track");
    const prev = carousel.querySelector(".is-prev");
    const next = carousel.querySelector(".is-next");
    // the carousel fades in as one piece, so boxes off to the side are not left hidden
    [...track.children].forEach((item) => item.classList.remove("reveal"));

    const update = () => {
      prev.disabled = track.scrollLeft <= 2;
      next.disabled = track.scrollLeft >= track.scrollWidth - track.clientWidth - 2;
    };
    const slide = (direction) => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const step = track.firstElementChild.offsetWidth + parseFloat(getComputedStyle(track).columnGap);
      track.scrollBy({ left: direction * step, behavior: reduced ? "auto" : "smooth" });
    };

    prev.addEventListener("click", () => slide(-1));
    next.addEventListener("click", () => slide(1));
    track.addEventListener("scroll", update, { passive: true });
    if ("ResizeObserver" in window) new ResizeObserver(update).observe(track);
    update();
  });
}

function setupReveal() {
  const items = [...document.querySelectorAll(".reveal")];
  if (!items.length) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
    items.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12 });

  items.forEach((item) => observer.observe(item));
}

function initThemeToggle() {
  const btn = document.querySelector(".theme-toggle");
  if (!btn) return;
  const sync = () => {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    btn.setAttribute("aria-label", isDark ? "Switch to white background" : "Switch to dark background");
  };
  btn.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch (e) {}
    sync();
  });
  sync();
}

window.addEventListener("hashchange", route);
initThemeToggle();
route();
