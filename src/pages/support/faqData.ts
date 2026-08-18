export interface FaqAnswerBlock { tag: 'p' | 'li'; text: string; }
export interface FaqItem { q: string; ans: FaqAnswerBlock[]; }
export interface FaqCategory { cat: string; questions: FaqItem[]; }

export const faqCategories: FaqCategory[] = [
  {
    cat: "AsterionDB \u2013 A ZeroTrust Data Security Platform",
    questions: [
      {
        q: "What is AsterionDB?",
        ans: [
          { tag: "p", text: "AsterionDB is a comprehensive solution that merges all data types (structured & unstructured) and all business logic in the Oracle Database. AsterionDB provides a complete environment within which to build, develop and test fully integrated applications and software systems." },
          { tag: "p", text: "Unlike other design paradigms that rely upon separate systems to manage structured data, unstructured data and business logic, AsterionDB merges these critical components within a common architecture. The results are increased data availability, security, efficiency, ease of use and development." },
          { tag: "p", text: "AsterionDB moves beyond \u2018zero-trust\u2019 by implementing a security model that enforces granular security for all data access and modification operations. AsterionDB ensures that only your audited, secure business logic is allowed to access your data." },
          { tag: "p", text: "AsterionDB includes components that turn the middle-tier into an elastic, security isolation layer. With no business logic or data resources, the middle-tier\u2019s sole responsibility is to act as a protocol transformation layer between the client and data layers." },
        ],
      },
      {
        q: "Moving my files into a database seems scary, is it?",
        ans: [
          { tag: "p", text: "You already have your files in a database. The legacy file system is in fact a database! It was also the first successful mission critical application. But the file system is saddled by an archaic design paradigm that AsterionDB helps you to move beyond." },
        ],
      },
      {
        q: "What does the AsterionDB architecture look like?",
        ans: [
          { tag: "p", text: "The AsterionDB system architecture is fairly straightforward. We have components in the database and on a compute node." },
          { tag: "p", text: "In the database, we have all of the schema objects such as tables, packages, users etc." },
          { tag: "p", text: "On the compute node we have four framework components:" },
          { tag: "li", text: "DbTwig \u2013 this is a Node-JS / Express based middle-tier application that handles the protocol transformation between HTTP and SQL" },
          { tag: "li", text: "DbPluginServer \u2013 this framework component adds intelligence to the database" },
          { tag: "li", text: "DbObscura \u2013 this framework component provides file system gateway capabilities" },
          { tag: "li", text: "DbStreamer \u2013 this framework component enables direct HTTP streaming of unstructured content from the database" },
        ],
      },
      {
        q: "What programming languages are used in AsterionDB?",
        ans: [
          { tag: "p", text: "The AsterionDB components are written in C, PL/SQL and JavaScript primarily. We use SQLDeveloper to write, test and debug all of our data-layer code written in PL/SQL. We use VisualCode to write our JavaScript based Web application and DbTwig, the middle-tier adapter." },
        ],
      },
      {
        q: "Is AsterionDB only available for the Oracle Database?",
        ans: [
          { tag: "p", text: "Yes. The Oracle Database is the only RDBMS with the advanced capabilities that are required by AsterionDB." },
          { tag: "p", text: "You can still use AsterionDB, however, in other environments through our HTTP based RestAPI. In this case, AsterionDB looks just like another service that you utilize over the network." },
        ],
      },
      {
        q: "Is AsterionDB an alternative to NoSQL?",
        ans: [
          { tag: "p", text: "Yes, most definitely. We are the preferred alternative to NoSQL when it comes to managing unstructured data. NoSQL is crippled by the extensive data transformation required to store, retrieve and work with binary documents. In contrast AsterionDB, coupled with the Oracle Database, treats unstructured data as LOBs that are stored in BLOB or CLOB columns. We also allow existing file-based programs to continue accessing data as a file when needed and directly integrate HTTP streaming capabilities into the database." },
          { tag: "p", text: "In contrast, NoSQL will never be able to match the integrated and converged nature of the AsterionDB / Oracle combination, especially when it comes to managing business logic. NoSQL is crippled again by its inability to directly express business logic within the data layer." },
          { tag: "p", text: "NoSQL is also unable to provide the baseline security capabilities required by AsterionDB." },
          { tag: "p", text: "Finally, the Oracle Database supports JSON as a data-type stored in a table/column. AsterionDB, in fact, uses this capability throughout its architecture for both data storage and as a transmission format." },
        ],
      },
      {
        q: "Is AsterionDB an alternative to Amazon S3 and Object Storage?",
        ans: [
          { tag: "p", text: "Yes. AsterionDB can manage objects of any size and allow you to deeply integrate unstructured data into your application architecture. S3. in comparison, is an entirely separate system that you must manage and integrate into your application architecture." },
          { tag: "p", text: "In on premises situations where database storage costs are largely mitigated, you may choose to keep all of your objects online and available. In cloud based situations where database storage costs are of concern, AsterionDB can manage the off-loading of objects into various states of \u2018cold storage\u2019." },
        ],
      },
      {
        q: "Is AsterionDB an alternative to DBFS?",
        ans: [
          { tag: "p", text: "Yes. DBFS is technology from Oracle that simulates a POSIX compliant file system in the database. Given that DBFS maintains POSIX compliance, it is subject to many of the same security and organizational deficiencies as the legacy file system itself." },
          { tag: "p", text: "DBFS only handles file based access to unstructured data. In contrast, AsterionDB provides built in support for streaming." },
          { tag: "p", text: "Finally, AsterionDB is a comprehensive platform that converges many aspects within the database. This gives you a single point-of-view when developing and operating software systems. DBFS only provides one aspect of what AsterionDB can do." },
        ],
      },
      {
        q: "Oracle has a Converged Database \u2013 what\u2019s the difference?",
        ans: [
          { tag: "p", text: "Oracle\u2019s converged database provides the basic underlying facilities and features that The AsterionDB Converged Computing Platform relies upon. You can think of us as the \u2018Icing on the Cake\u2019!!!" },
        ],
      },
      {
        q: "What can I build with AsterionDB?",
        ans: [
          { tag: "p", text: "You can build any type of application or system that utilizes unstructured data with AsterionDB. You can treat AsterionDB as a service that just handles unstructured data for you or you can do a deeper integration where your entire application stack is implemented using AsterionDB." },
          { tag: "p", text: "Applications written to the AsterionDB standard inherit all of the advanced security and operational benefits incorporated into AsterionDB." },
          { tag: "p", text: "AsterionDB\u2019s extensible architecture guarantees that you can incorporate complex logic directly at the data-layer. This is a critical capability that facilitates the migration of business logic out of the middle-tier. AsterionDB\u2019s extensibility is used to directly incorporate complex logic that enable integrated features such as image processing, OAuth verification, SMTP transmission, DICOM object processing and OCR analysis." },
        ],
      },
      {
        q: "What is the easiest way to get started?",
        ans: [
          { tag: "p", text: "AsterionDB is available and free to use for development and evaluation purposes when using Oracle\u2019s Always Free products (e.g. database, compute instance, load balancer) in the cloud. See the \u2018Getting Started\u2019 section below." },
        ],
      },
      {
        q: "Is it a big leap or can I go step-by-step?",
        ans: [
          { tag: "p", text: "You can bring AsterionDB into your organization in a step-by-step manner. In many circumstances, it can be relatively easy and straightforward to migrate your unstructured data into AsterionDB. This gives you your biggest bang for the buck. Here\u2019s the three ways you can begin using AsterionDB:" },
          { tag: "li", text: "Migrate your unstructured data. Just by taking this step you will immediately reduce your cybersecurity risk profile and gain many of the operational benefits brought by AsterionDB. This step could be as simple as moving the data, correlating object-ids with the old file locations and modifying existing SELECT statements." },
          { tag: "li", text: "If you have an existing application that already has a lot of business logic at the data layer in stored pacakges, AsterionDB can assist you in transforming your middle-tier code down to the data layer. This activity usually concerns the migration of SELECT statements and can be done in phases." },
          { tag: "li", text: "You may choose to use AsterionDB for projects that are building entirely new software systems. In this instance, we are an excellent option to consider during the POC phase." },
        ],
      },
      {
        q: "What is AsterionDB\u2019s mission statement?",
        ans: [
          { tag: "p", text: "AsterionDB\u2019s mission is to replace the legacy file system paradigm \u2013 and reinvent computer science along the way." },
        ],
      },
      {
        q: "What is AsterionDB\u2019s prior history?",
        ans: [
          { tag: "p", text: "AsterionDB has an extensive prior history. The central architectural concept of converged computing where all assets are located in the database was first embodied in a product created by Steve Guilford, AsterionDB\u2019s CEO in 1992. SQL*VOX was a telecommunications application development environment where all of the resources were located in the database \u2013 including the voice data required by the interactive voice response applications." },
          { tag: "p", text: "In 2007, SQL*VOX was revamped. This process led to the discovery of the techniques that directly extend the logical capabilities of the database. SQL*VOX was eventually withdrawn from the market. Over the course of 10 years, a number of significant technologies were created, all leading to AsterionDB today:" },
          { tag: "li", text: "In 2011, the first AsterionDB framework component was created, The Database Plugin Server. This component makes it easy to extend the logical capability of the database" },
          { tag: "li", text: "In 2012, DbStreamer, the AsterionDB component which enables direct HTTP streaming of unstructured content was created" },
          { tag: "li", text: "In 2013, DbObscura, the AsterionDB component which enabled direct file system gateway capabilities in the database was created" },
          { tag: "li", text: "DbTwig, AsterionDB middle-tier technology was created in 2020" },
          { tag: "li", text: "The AsterionDB web application has been under development and refinement since 2018" },
          { tag: "li", text: "AsterionDB has been running in the Oracle Cloud Infrastructure since 2017" },
        ],
      },
    ],
  },
  {
    cat: "Benefits & Efficiencies",
    questions: [
      {
        q: "What does AsterionDB do for me operationally?",
        ans: [
          { tag: "p", text: "AsterionDB extends policies and procedures that you already have in place for structured data stored in the Oracle Database to all of your unstructured data. You will streamline your policies and maintenance procedures. You will also simplify your architecture, making it easier to maintain system availability. Here\u2019s some examples of our operational benefits:" },
          { tag: "li", text: "System Backups \u2013 With AsterionDB, one activity will now backup all of your structured and unstructured data. This has an enormous operational benefit by entirely eliminating any risk of your structured and unstructured data being out of sync. Another consideration is the impact of backing up millions of files in a file system. This can be a critical bottleneck due to the transaction like nature of accessing and copying millions of files. In contract, backing up a million objects in the database is directly akin to backing up a table with a million rows in it (i.e. there is no transaction penalty). Finally, if you have all of your business logic at the data layer, you will also keep that in sync with the data." },
          { tag: "li", text: "System Restore \u2013 Following upon the system backup benefit, when you restore an AsterionDB backup, you will use one operation for both the structured and unstructured data \u2013 and possibly your business logic too. There will be no doubt your data sets are in sync nor will you wait for multiple actions to complete. One activity could possibly restore 80% of your architecture." },
          { tag: "li", text: "System Replication \u2013 If you have to maintain a replicated system to guarantee availability you will benefit from the same factors that enhance your backup and restore activities. One replication process will potentially handle all of your data (structured & unstructured) as well as your business logic. Again, one activity has the potential of replicating up to 80% of your apparatus." },
          { tag: "li", text: "System Audit & Compliance \u2013 Many organizations face regular audits of data and logic to maintain certifications and compliance." },
        ],
      },
      {
        q: "What does AsterionDB replace?",
        ans: [
          { tag: "p", text: "AsterionDB replaces the legacy, hierarchical file system and all of the policies and procedures that concern managing unstructured data with a unified approach centered around the Oracle database. We move file based user assets into the database and replace the rigid file naming convention with a dynamic, flexible keyword/tagging mechanism." },
          { tag: "p", text: "AsterionDB\u2019s elastic security isolation layer replaces the typical middle-tier. By moving all data and logic resources out of the middle-tier, AsterionDB transform this layer into a generic, easily replaced component that merely serves as a translation agent between the network and the database." },
          { tag: "p", text: "In relatively simple terms, it is more efficient to add storage to your database and thus retire legacy technologies, techniques and hardware." },
          { tag: "p", text: "When viewed at data-center scale AsterionDB delivers an across the board reduction in resources including things like energy consumption, insurance and compliance costs, certification policies, manpower allocation and so-forth." },
        ],
      },
      {
        q: "I have a lot of duplicated content, does AsterionDB help with this?",
        ans: [
          { tag: "p", text: "Yes, AsterionDB, coupled with Oracle\u2019s BLOB de-duplication features, is an ideal solution to this problem. You may have a situation where the same content is stored by multiple users, each with their own unique filename and path. With AsterionDB, multiple users of the system are able to keep content that resolves down to the same bits while still maintaining their own \u2018pathway\u2019 to the data as expressed by keywords and tags." },
        ],
      },
      {
        q: "How does AsterionDB help me maximize my investment?",
        ans: [
          { tag: "p", text: "By leveraging your already existing Oracle investment we are able to weave in all of the unstructured data and business logic that your applications and systems rely upon. For a small increment in cost, we eliminate redundant operational tasks, hardware and associated expenses." },
          { tag: "p", text: "Now, your investment will include a direct impact upon your security exposure and potentially reduce your cybersecurity insurance costs." },
        ],
      },
    ],
  },
  {
    cat: "Licensing & Pricing",
    questions: [
      {
        q: "What are your license terms?",
        ans: [
          { tag: "p", text: "AsterionDB\u2019s license terms are available on a yearly bassis for on premise and cloud installations. We charge based upon the number of OCPU\u2019s utilized for the database that hosts the AsterionDB installation. In addition, we offer monthly terms in the cloud." },
          { tag: "p", text: "Cloud based installations utilize the \u2018Bring Your Own License\u2019 model." },
        ],
      },
      {
        q: "How much does AsterionDB cost?",
        ans: [
          { tag: "p", text: "Our yearly base price starts at $40,000.00 (USD) per year per OCPU, support included. Flexible pricing is available for $4,000.00 (USD) per month per OCPU, support included." },
          { tag: "p", text: "Proof-of-Concept licensing is available, with full support, for $25,000.00 (USD). This license allows you to build POC and initial systems without restrictions as to the number of OCPUs utilized. AsterionDB provides complete support, training and 40 hours of consulting. The POC license term is for 6 months." },
          { tag: "p", text: "Cloud and on premise pricing are equivalent." },
          { tag: "p", text: "Please contact us for a specific price quote: support@asteriondb.com" },
          { tag: "p", text: "AsterionDB is available at no-charge when used with Oracle\u2019s Always Free database and associated technologies." },
        ],
      },
      {
        q: "AsterionDB\u2019s pricing is expensive, are discounts available?",
        ans: [
          { tag: "p", text: "AsterionDB is mission critical, enterprise grade software and priced accordingly. AsterionDB is a \u2018land and expand\u2019 solution. Finding additional uses for AsterionDB will deliver increased value and efficiency." },
        ],
      },
      {
        q: "Support Terms",
        ans: [
          { tag: "p", text: "Support by phone and email is included in all fully licensed installations. Support is available during normal business hours unless other specific arrangements are made. Complimentary email support is available during the initial installation process when using Always Free AsterionDB." },
        ],
      },
    ],
  },
  {
    cat: "System Requirements, Provisioning, Installation And Configuration",
    questions: [
      {
        q: "What are the basic requirements for AsterionDB?",
        ans: [
          { tag: "p", text: "The basic requirements for AsterionDB are:" },
          { tag: "li", text: "An Oracle Database \u2013 version 19c and above" },
          { tag: "li", text: "An OracleLinux compute instance" },
        ],
      },
      {
        q: "Which versions of the Oracle Database do you support?",
        ans: [
          { tag: "li", text: "Oracle Database versions 19c and above" },
          { tag: "li", text: "Cloud and on premises database installations" },
          { tag: "li", text: "Oracle Autonomous Database \u2013 (Transaction Processing and Data Warehouse)" },
          { tag: "li", text: "Exadata" },
          { tag: "li", text: "Container databases" },
          { tag: "li", text: "Oracle\u2019s Always-Free Autonomous database" },
          { tag: "li", text: "OracleXE" },
          { tag: "li", text: "Oracle VM based database installations" },
        ],
      },
      {
        q: "Which version of the Autonomous Database should I choose?",
        ans: [
          { tag: "p", text: "AsterionDB is compatible with both the Data Warehouse and the Transaction Processing versions of the Automous Database. Choosing which one to use is based largely upon whether the content stored within is primarily accessed by applications using an index value or by end users through a web application." },
          { tag: "p", text: "Here\u2019s two examples to explain the difference:" },
          { tag: "li", text: "You have an application that integrates images (millions of them) and it has to display the appropriate ones based on the context. Think of an insurance claims application. In this case, the insurance claims database has a \u2018pointer\u2019 to the images associated with a specific insurance claim. This pointer also serves as an index into AsterionDB. Here, we will want to use a Transaction Processing database because the majority of our data access operations will be through index values." },
          { tag: "li", text: "You are a investigator for a law firm that must curate a large number of email messages looking for references to individuals and evidence. Here you will use AsterionDB\u2019s keyword tagging and data mining mechanism to build a knowledge base that you can query and continually refine. In this instance, most of your data access will be through the meta-data matrix maintained in AsterionDB\u2019s keyword tagging mechanism. You will want to use the Data Warehouse in this scenario." },
        ],
      },
      {
        q: "What are the minimum hardware requirements?",
        ans: [
          { tag: "p", text: "AsterionDB is a very compact and efficient architecture. AsterionDB can run comfortably within the limitations of Oracle\u2019s FreeTier offerings, which gives us a basic guideline:" },
          { tag: "li", text: "An Oracle database supported by 1 OCPU" },
          { tag: "li", text: "An OracleLinux 7.9 based compute node with 1Gb of memory" },
          { tag: "p", text: "This configuration also serves as a basic starting point for a development system as well." },
        ],
      },
      {
        q: "What are the optimal requirements for a Cloud implementation?",
        ans: [
          { tag: "p", text: "For cloud based implementations of AsterionDB, you will need to place the compute node behind a load balancer. How you size and provision the load balancer will be determined by your predicted network bandwidth requirements." },
          { tag: "p", text: "Your load balancer will also need an SSL certificate. We provide a script that will perform a basic load balancer configuration and install an SSL certificate using Certbot and LetsEncrypt." },
          { tag: "p", text: "You will also probably want to use a more robust compute node and create a second compute node to fill out your load balancer\u2019s backend set." },
        ],
      },
      {
        q: "Can I use a GPU enabled compute node?",
        ans: [
          { tag: "p", text: "Yes! If your use-case requirements call for advanced GPU processing, you can provision an appropriate compute node and configure it to connect to your AsterionDB installation. This is commonly seen in use-cases that utilize advanced capabilities provided by the DbPluginServer such as media analysis, AI/ML processing and so forth." },
        ],
      },
      {
        q: "How hard is it to install AsterionDB?",
        ans: [
          { tag: "p", text: "It is very easy to install AsterionDB. Experienced users can have a complete system consisting of a load balancer, SSL certificates, a compute node and an Autonomous Database running within 20 minutes. Automated deployment is available as well." },
          { tag: "p", text: "AsterionDB can be used in the cloud and on premises. For cloud based installations we have an Oracle Marketplace image that you will use to create a compute instance. We also have scripts that help you with the cloud installation process. You will need a basic understanding of the Oracle Cloud Infrastructure and know how to copy OCIDs, create a database and so forth." },
          { tag: "p", text: "For on premises installations against your database, you will use an OracleLinux based compute instance. We have a docker image that provides scripts which automate the software setup, download and installation process. You will be responsible for creating appropriate network components and making the needed database connections." },
          { tag: "p", text: "For those that planning an on premises installation, we suggest starting with a cloud based Always Free installation to learn the basic process and then apply that knowledge to your situation." },
        ],
      },
      {
        q: "What does a typical installation look like?",
        ans: [
          { tag: "p", text: "Our typical installation consists of:" },
          { tag: "li", text: "A load balancer" },
          { tag: "li", text: "One or more AsterionDB compute instances" },
          { tag: "li", text: "An Oracle Database" },
        ],
      },
      {
        q: "Which Cloud Infrastructures Does AsterionDB Support",
        ans: [
          { tag: "p", text: "AsterionDB can be used any cloud infrastructure that supports the Oracle Database. This includes not only the Oracle Cloud Infrastructure but other major cloud vendors as well." },
        ],
      },
      {
        q: "Can AsterionDB run on a laptop?",
        ans: [
          { tag: "p", text: "Yes. We officially support OracleLinux. AsterionDB is known to run on Fedora but that platform is not officially supported by Oracle or AsterionDB." },
        ],
      },
      {
        q: "Can I use AsterionDB on premises?",
        ans: [
          { tag: "p", text: "Yes. AsterionDB has the same basic footprint on premises as it does in the cloud. You can also configure local compute instances that connect to cloud based installations. This is typically used to ingest content through AsterionDB\u2019s integrated file-system gateway." },
        ],
      },
    ],
  },
  {
    cat: "System Updates",
    questions: [
      {
        q: "How often are system updates issued?",
        ans: [
          { tag: "p", text: "Security patches aside, AsterionDB observes a bi-annual production software update release cycle. Our major version release comes out in March and an interim upgrade issues in September." },
          { tag: "p", text: "It is recommended that users upgrade their system at least once a year." },
        ],
      },
      {
        q: "What does the update process look like?",
        ans: [
          { tag: "p", text: "Because of the converged nature of the AsterionDB platform, our update process is very simple and straightforward." },
          { tag: "p", text: "Your activity will center around updating the database (schema, logic) and the compute node(s) (web application, framework services). You will use a docker command to download the software release. Updating the database entails running an update script. For this step you will need your DBA password. Updating the web application and framework services is accomplished by restarting the system components." },
        ],
      },
      {
        q: "Is AsterionDB capable of being hot patched?",
        ans: [
          { tag: "p", text: "Yes. Because of the converged and condensed nature of AsterionDB, updating the schema and business logic in the database will take care of most of your update requirements." },
          { tag: "p", text: "DbTwig, our middle-tier adapter, does not have to be restarted after changes to the data-layer. By design, DbTwig does not hold any application resources or business logic. There may be some specialized \u2018gateway\u2019 logic to handle transformations at the network layer (e.g. OAuth handling) but that logic typically evolves slowly after initial implementation. Regardless, updating DbTwig and any integrated middle-tier logic is usually confined to recompiling/building the JavaScript application and restarting the service." },
          { tag: "p", text: "Our JavaScript based web application distributes as a pre-built tarball that is merely unpacked over the previous version." },
          { tag: "p", text: "Please see the discussion in the Programming and Integration section regarding the software development lifecycle." },
        ],
      },
    ],
  },
  {
    cat: "System Operations and Management",
    questions: [
      {
        q: "How do I guarantee high-availability and perform disaster recovery?",
        ans: [
          { tag: "p", text: "Given that all of AsterionDB\u2019s resources are contained within the database, what you do to maintain the availability and recovery of the database feeds directly into how you will accomplish the same for AsterionDB. It can be simply said that if your database is up and running, you have a very significant portion of your apparatus in place." },
          { tag: "p", text: "Decisions such as using Oracle DataGuard for data replication, database redundancy and multiple availability domains will be specific to your unique requirements. In the end, these decisions will be guided by the availability and recovery requirements of your database." },
        ],
      },
      {
        q: "How are system backups accomplished?",
        ans: [
          { tag: "p", text: "AsterionDB is backed up when you backup your database. There is no other action required. Your AsterionDB installation can also be exported using Oracle Data Pump." },
        ],
      },
      {
        q: "Is there a centralized management console?",
        ans: [
          { tag: "p", text: "Yes. The system administrator has access to centralized logging, error reporting and user login activity. The system administrator also has the ability to fine tune the installation for specific operation requirements such as new user enrollment, user session timeout, etc." },
        ],
      },
      {
        q: "Is AsterionDB capable of sending out alerts?",
        ans: [
          { tag: "p", text: "Yes. AsterionDB can be configured to send alerts by SMTP. See this link for more information on outbound email support \u2013 Email Support" },
        ],
      },
      {
        q: "Do I need special tablespaces?",
        ans: [
          { tag: "p", text: "In non-autonomous scenarios, you will want to create a dedicated tablespace for AsterionDB and enable an unlimited quota for the AsterionDB user. Here is an example of the SQL statements to use:" },
          { tag: "p", text: "create tablespace lob_data datafile '/your/database/data/directory/lobData01.dbf' size 5G reuse online nologging default storage (maxextents unlimited); alter user asteriondb_objvault quota unlimited on lob_data; How do I monitor database space utilization?You can monitor basic tablespace space utilization using standard DBA tools such as Oracle Enterprise Manager. AsterionDB also allows you to see space utilization by user and by object." },
        ],
      },
      {
        q: "Do you provide logging of all object access operations?",
        ans: [
          { tag: "p", text: "Yes, all access operations, whether by HTTP streaming or file based I/O is logged." },
        ],
      },
    ],
  },
  {
    cat: "Performance and Elasticity",
    questions: [
      {
        q: "I\u2019ve heard that storing and working with BLOBs in the database is slow, is it?",
        ans: [
          { tag: "p", text: "It was, long ago, but not anymore. AsterionDB is a highly refined system that is designed specifically to maximize unstructured data I/O in the database. Furthermore, we utilize Oracle SecureFiles technology which was specifically built into the database to provide maximum efficiency when working with BLOB data." },
        ],
      },
      {
        q: "Can I put millions of objects in AsterionDB?",
        ans: [
          { tag: "p", text: "Of course. The database is built to manage millions of rows. Storing millions of objects is not that much different that having a table with a large number of rows." },
        ],
      },
      {
        q: "What kind of performance can I expect",
        ans: [
          { tag: "p", text: "AsterionDB will be publishing benchmark figures in the future. For now we can rely our observations from testing and initial internal benchmarking." },
          { tag: "p", text: "We have created databases on Oracle\u2019s shared infrastructure using both Data Warehouse and OLTP versions of the Autonomous Database coupled with a standard Flex-shape compute instance. The test database was populated with \u2018snowball\u2019 images (a 64\u00d764 image of random pixels, 180K in size) using two concurrent generation/ingestion processes on the compute instance." },
          { tag: "p", text: "The database sustained transactions rates of approximately 750 images per minutes. Over two million images were ingested in 48 hours. AsterionDB is able to retrieve, by object-id, an index value, a specific object with sub-second response times." },
          { tag: "p", text: "We regularly see sustained data ingestion speeds for large user-data files ranging from 50 to 80 Megabytes per second." },
        ],
      },
      {
        q: "Is AsterionDB Elastic?",
        ans: [
          { tag: "p", text: "Yes, AsterionDB\u2019s cloud elasticity is a model of simplicity. We scale along four dimensions:" },
          { tag: "li", text: "The database. When you scale the number of OCPUs you are directly impacting the raw performance of AsterionDB." },
          { tag: "li", text: "Database storage. Scaling your database storage gives you a simple, single point of implementation when you need to increase the amount of unstructured data you can store." },
          { tag: "li", text: "Compute instances. You can scale the compute instances hooked up to your AsterionDB database to suit your needs. Depending on the type of processing required, you may choose a compute instance with HPC capabilities or increased network bandwidth. You can also increase the number of compute nodes in your load balancer sets in response to increased network traffic. It is also important to note that your compute instance will derive from a published image that makes system generation quick and easy." },
          { tag: "li", text: "The load balancer. If you are experiencing or expect increased network traffic, the OCI provides flexible load balancer shapes that make the process of scaling your incoming network bandwidth easy." },
        ],
      },
    ],
  },
  {
    cat: "Security",
    questions: [
      {
        q: "How does AsterionDB stop ransomware, viruses and hackers?",
        ans: [
          { tag: "p", text: "We do this in several ways but the easiest thing to remember is:" },
          { tag: "p", text: "We migrate all user data files out of the file system and into the database. This means that when ransomware, viruses and hacker scan the file system, they do not find any assets. Since these cybersecurity threats rely on discovering assets in the file system, they are cut-off and have no where to go." },
          { tag: "p", text: "For further information on how we stop ransomware, viruses and hacker, see our Security section on the website." },
        ],
      },
      {
        q: "Is AsterionDB FedRAMP or FIPS certified?",
        ans: [
          { tag: "p", text: "No, AsterionDB has not achieved FedRAMP or FIPS certification presently. We do have plans to achieve these certifications." },
          { tag: "p", text: "A majority of AsterionDB\u2019s infrastructure is based upon the Oracle Database and the Oracle Cloud Infrastructure. This will make the process of attaining these certifications very straightforward. The converged nature of the AsterionDB architecture will also make this process easier than most." },
          { tag: "p", text: "It is also important to note that any application you write to the AsterionDB standard will be more easily certified for FedRAMP and FIPS compliance due to your choice to build upon the Oracle and AsterionDB platforms." },
        ],
      },
      {
        q: "How does AsterionDB implement \u2018zero-trust\u2019?",
        ans: [
          { tag: "p", text: "AsterionDB implements a zero-trust architecture by applying a granular access mechanism for all unstructured data. Unlike the common, legacy file system where a user or a hacker can view all assets in a directory, AsterionDB limits access to objects based upon a \u2018WHERE\u2019 clause in a \u2018SELECT\u2019 statement. Therefore, only the exact objects requested by the client are returned and visible at any given time." },
        ],
      },
      {
        q: "Does AsterionDB limit network discovery?",
        ans: [
          { tag: "p", text: "Yes, AsterionDB greatly limits network discovery. We do this by moving all assets (data and logic) to the data-layer. We then limit middle-tier (network) access to a generic RestAPI that exposes a single entry point." },
          { tag: "p", text: "As a result, when a hacker accesses a middle-tier component, they find no resources and an API that only describes a single function." },
        ],
      },
      {
        q: "What does \u2018Granular Security\u2019 mean?",
        ans: [
          { tag: "p", text: "Granular security, essentially, means that your business logic brokers every access and manipulation of your data. Applications built to the AsterionDB standard, by design, ensure that some aspect of your business logic is in between the user and your data." },
          { tag: "p", text: "Granular security can be thought of as the opposite of ad-hoc, insecure data access, which what happens when a hacker, ransomware or a virus attacks your data in the file system." },
        ],
      },
      {
        q: "Is AsterionDB RASP capable?",
        ans: [
          { tag: "p", text: "RASP is an acronym coined by Gartner that means Runtime Application Self Protection." },
          { tag: "p", text: "Yes. AsterionDB is a RASP capable system and allows you to build applications that are RASP capable as well. See the next question for an example of how we implement RASP capabilities." },
        ],
      },
      {
        q: "Does AsterionDB reduce the time between intrusion and detection?",
        ans: [
          { tag: "p", text: "Yes, AsterionDB can significantly reduce the time between a cybersecurity intrusion and it\u2019s detection. This is also related to how we implement RASP capabilities. Here is an example:" },
          { tag: "p", text: "One of the first things ransomware, hackers and viruses will do is scan local and networked directories looking for assets to compromise. In AsterionDB, it is now an anti-pattern to scan directories looking for assets. AsterionDB can detect this activity and trigger alerts or progressively reduce system availability in response to an attack." },
        ],
      },
      {
        q: "What is an AsterionDB Secure Weblink?",
        ans: [
          { tag: "li", text: "Expiration date \u2013 A weblink can be made to expire after a specified date" },
          { tag: "li", text: "Access limit \u2013 A weblink can be made to expire after a specified number of access operations" },
          { tag: "li", text: "IP Address \u2013 A weblink can only be accessed by a client from a specific IP address" },
        ],
      },
    ],
  },
  {
    cat: "Using AsterionDB",
    questions: [
      {
        q: "Do I have to be a computer expert to use AsterionDB?",
        ans: [
          { tag: "p", text: "You do not have to be a computer expert to use AsterionDB. If you are familiar with the file system and are comfortable working with the file browser (explorer) the transition to AsterionDB will be straightforward. Your main interaction with AsterionDB will be through an integrated Web Application which is our replacement for the file browser." },
        ],
      },
      {
        q: "What kind of files can I store in AsterionDB?",
        ans: [
          { tag: "p", text: "You can store any kind of user data file in AsterionDB. AsterionDB has built-in capabilities that allow you to define the types of objects that will be stored." },
          { tag: "p", text: "You have full control over how traditional file name extensions map to a corresponding object type." },
        ],
      },
      {
        q: "How do I migrate my files into AsterionDB?",
        ans: [
          { tag: "p", text: "There are two methods of ingesting content into AsterionDB \u2013 through the web application and by using a file system gateway." },
          { tag: "p", text: "The web application allows for online ingestion of content using a browser interface. This is appropriate for ad-hoc ingestion of content but it is not suitable for high speed, large data ingestion." },
          { tag: "p", text: "AsterionDB has an integrated technology component, DbObscura, that allows us to implement a file system gateway. Using the AsterionDB RestAPI, a file name can be created that can be used by a program or the \u2018copy\u2019 command to write content into AsterionDB. In addition, a drop-directory can be created in the file system which allows for the dropping of content into AsterionDB." },
          { tag: "p", text: "See the section Filesystem Gateway for more information." },
        ],
      },
      {
        q: "If my files are in the database, how do I find them?",
        ans: [
          { tag: "p", text: "AsterionDB replaces the rigid file naming convention with a dynamic, flexible keyword/tagging mechanism. AsterionDB includes an integrated web application that is our replacement for the file browser. Using the web application, you can search for assets based on object type, keywords, date of use, etc." },
        ],
      },
      {
        q: "How is streaming of unstructured data accomplished?",
        ans: [
          { tag: "p", text: "AsterionDB has a built-in framework component, DbStreamer which enables the direct streaming of unstructured content from the database. The AsterionDB RestAPI has functions that generate a weblink that can be used to stream an object." },
          { tag: "p", text: "AsterionDB is capable of determining if an object can be streamed straight to the browser of if the object must be streamed for \u2018download\u2019 only. This feature allows you to stream displayable content to a browser, for example, but cause the browser to download content that can not be displayed (e.g. an archive file)." },
        ],
      },
      {
        q: "Can keywords and tags be generated automatically?",
        ans: [
          { tag: "p", text: "Yes. AsterionDB has a built-in path parser that will turn an object\u2019s original file location into usable keywords and tags." },
          { tag: "p", text: "AsterionDB also allows you to build advanced keyword tagging algorithms as well." },
        ],
      },
      {
        q: "Can I build a knowledge base with AsterionDB?",
        ans: [
          { tag: "p", text: "Yes, AsterionDB is an excellent choice for a knowledge base. AsterionDB\u2019s built-in keyword tagging mechanism gives you a means to richly describe and discover the insight that you derive and harvest from unstructured data. In addition, complex logic can be implemented directly at the data layer (see Plugins & Extensibility for more info) that allows you to extract valuable information from complex data types such as images, video and audio." },
        ],
      },
      {
        q: "Does AsterionDB support multiple users?",
        ans: [
          { tag: "p", text: "Yes. AsterionDB provides support for multiple users of the system. Based upon system configuration options a new user can access a signup page or be enrolled/invited by the system administrator." },
        ],
      },
      {
        q: "Can I share objects with other users?",
        ans: [
        ],
      },
      {
        q: "Can I share objects with non-users of AsterionDB?",
        ans: [
        ],
      },
      {
        q: "Can I keep versions of objects?",
        ans: [
        ],
      },
      {
        q: "Can I make my objects immutable?",
        ans: [
        ],
      },
    ],
  },
  {
    cat: "File System Gateway",
    questions: [
      {
        q: "Does AsterionDB support file-based programs?",
        ans: [
          { tag: "p", text: "AsterionDB has an integrated framework component, DbObscura, which allows us to easily support file based programs. DbObscura allows us to create file names on-the-fly, dynamically. These file names are comprised of random characters and carry no identifying information whatsoever. Unlike the traditional, legacy, file system AsterionDB was specifically designed to not reveal any metadata information in the file names that are utilized by the system." },
          { tag: "p", text: "We can generate a file name with read, read-write or write-only permissions and limit the number of times a file can be accessed and cause the file name to expire after a specified period of time." },
          { tag: "p", text: "File names are generated and passed to file based programs for them to use." },
        ],
      },
      {
        q: "Do most file-based programs work with AsterionDB?",
        ans: [
          { tag: "p", text: "Most file-based programs work. A majority of the programs we use are designed to accept a file name on the command line. In most cases, this is sufficient to allow the program to work with AsterionDB. You may have to fine-tune the number of times the file name can be opened depending on the requirements of a specific program." },
        ],
      },
      {
        q: "How are file names generated?",
        ans: [
          { tag: "p", text: "The AsterionDB RestAPI provides functions that allow the client to generate file names and create a group of file names. A group of file names is useful when a program will read a directory and open all of the files found within." },
          { tag: "p", text: "The AsterionDB Web Application allows a user to generate a file name on-demand for existing files." },
          { tag: "p", text: "The Web Application also allows a user to generate a file name for a new object. This file name can be used by a program to write to a \u2018new file\u2019." },
        ],
      },
      {
        q: "I have a program that opens files with a modal, what do I do?",
        ans: [
          { tag: "p", text: "Many custom written applications use an operating system or development-library provided function that presents a \u2018file open screen\u2019. This screen allows us to navigate through the file system to find the file we want to open." },
          { tag: "p", text: "If you have a custom application that utilizes this type of functionality, at this time you have two choices:" },
          { tag: "li", text: "Generate a file name and call the program with the file name specified on the command line." },
          { tag: "li", text: "Generate a file name within a specific sub-directory managed by AsterionDB and use your program\u2019s existing functionality to navigate to the AsterionDB sub-directory and then open the file." },
        ],
      },
      {
        q: "What is a \u2018drop directory\u2019?",
        ans: [
          { tag: "p", text: "The AsterionDB file system gateway has the ability to create a \u2018drop directory\u2019 that you can use to directly ingest content into AsterionDB. The drop directory appears as a subdirectory within your file system. You can copy content into the drop directory with the command line or a using a file-browser to drag-and-drop or copy-paste." },
        ],
      },
    ],
  },
  {
    cat: "Programming and Integration",
    questions: [
      {
        q: "Can I integrate AsterionDB into my existing applications?",
        ans: [
          { tag: "p", text: "Yes. AsterionDB can be integrated in two ways:" },
          { tag: "li", text: "Through a RestAPI that is called using standard HTTP/JSON mechanisms" },
          { tag: "li", text: "Through a RestAPI that is called by other database applications/services" },
        ],
      },
      {
        q: "What is the best approach to integrating AsterionDB into my applications?",
        ans: [
        ],
      },
      {
        q: "Can I write new applications with AsterionDB?",
        ans: [
          { tag: "p", text: "Yes. AsterionDB is a comprehensive platform that allows for the development of highly secure, integrated applications that merge all logic and data in the database." },
          { tag: "p", text: "We have a companion technology product, DbTwig, which enables the creation of applications (a.k.a. services) within the database." },
          { tag: "p", text: "https://github.com/asteriondb/dbTwig" },
          { tag: "p", text: "DbTwig comes with an integrated example application that shows you how to program with DbTwig. The example program also shows you how to migrate an existing application that references unstructured assets in the file-system to the database." },
          { tag: "p", text: "https://github.com/asteriondb/dbTwig/tree/master/examples/react" },
        ],
      },
      {
        q: "My programs need to be certified for compliance, can AsterionDB help?",
        ans: [
          { tag: "p", text: "Yes, AsterionDB can help you achieve regulatory compliance. Because of the converged nature of AsterionDB, much of your compliance tasks will be satisfied by the underlying capabilities of the platforms it is built upon \u2013 AsterionDB and Oracle." },
          { tag: "p", text: "AsterionDB has plans to achieve FedRAMP and FIPS compliance as well as other certifications as market forces dictate. Please see this answer for more information." },
        ],
      },
      {
        q: "What kind of programming skills do I need?",
        ans: [
          { tag: "p", text: "If you are using the HTTP/JSON RestAPI you can program in any language or low-code environment of your choice. In this instance AsterionDB looks like a black-box that just answers the API request posted over HTTP." },
          { tag: "p", text: "If you are using DbTwig and/or the RestAPI from another database application or service then you will already know about Oracle, PL/SQL and the SQL language. In this instance you will be making a straightforward call to a database package." },
        ],
      },
      {
        q: "Is PL/SQL the only choice for developing business logic?",
        ans: [
          { tag: "p", text: "No. PL/SQL is certainly a preferred language but by no means is it the only choice. The key concept to keep in mind here is, we want the business logic to be in the database so that it benefits from all of the security and management features that AsterionDB extends to your unstructured data." },
          { tag: "p", text: "Let\u2019s take an AI/ML workflow as an example. In this scenario we often have code written in Python that interfaces to an AI/ML library. In addition, you may have ML models expressed in JSON or XML that drive your AI engine. These components, Python, JSON & XML are all expressions of your business logic and they too can reside in AsterionDB." },
          { tag: "p", text: "AsterionDB has the ability to run Python scripts directly from the database. This is an example of how we can move business logic, regardless of the language, and run the code from the database." },
        ],
      },
      {
        q: "What is the software development lifecycle?",
        ans: [
          { tag: "li", text: "the database where all of your business logic lives" },
          { tag: "li", text: "your client layer where you build the required UI components and applications" },
          { tag: "p", text: "The DbTwig middle-tier component is adaptive and resilient to changes in the data layer. This allows you to make changes to a package in the database, for instance, recompile the code and immediately test the modification." },
        ],
      },
      {
        q: "We have some tables with BLOBs, what\u2019s the difference?",
        ans: [
        ],
      },
      {
        q: "Is AsterionDB compatible with low-code tools?",
        ans: [
        ],
      },
      {
        q: "How is AsterionDB able to move all of its logic and data to the data-layer?",
        ans: [
          { tag: "li", text: "AsterionDB is able to extend the logical capability of the database" },
          { tag: "li", text: "AsterionDB leverages JSON in the database as a data transfer format to the client-layer." },
          { tag: "li", text: "AsterionDB has a companion open source project that we call DbTwig. DbTwig is the middle-tier magic that allows us to turn the middle-tier into an elastic security isolation layer. You can find out more about DbTwig here (opens in a new window) \u2013 https://github.com/asteriondb/dbTwig." },
        ],
      },
      {
        q: "Is AsterionDB getting rid of the middle-tier entirely?",
        ans: [
        ],
      },
      {
        q: "The middle-tier gives me flexibility, are you taking that away?",
        ans: [
        ],
      },
      {
        q: "Can I build micro-services with AsterionDB?",
        ans: [
        ],
      },
    ],
  },
  {
    cat: "Plugins and Extensions",
    questions: [
      {
        q: "What is \u2018logical extensibility\u2019?",
        ans: [
          { tag: "p", text: "In simple terms logical extensibility means that AsterionDB can make the database smarter." },
          { tag: "p", text: "Logical extensibility is a key feature. One of the ways we use it is to allow the database to understand any unstructured data type. AsterionDB has a built-in technology component, The Database Plugin Server, that allows us to easily extend the capabilities of the database. We use this to allow the database to understand any multimedia type and implement other core features." },
        ],
      },
      {
        q: "Why is \u2018logical extensibility\u2019 important?",
        ans: [
          { tag: "p", text: "The answer is simple. If you are going to move all of your unstructured data to the database, it\u2019s not good enough to just store the data, the database has to be able to understand the data in order to work with it. So, that\u2019s the first thing; you\u2019ve got to be able to understand any data-type that you will work with." },
          { tag: "p", text: "The second factor is that we have to ensure that any type of complex or esoteric logic can be incorporated at the data-layer. AsterionDB\u2019s integrated database plugin server gives us an easy pathway to integrate third-party logic directly into the database. This is what makes the database smarter!" },
        ],
      },
      {
        q: "What extensions come with AsterionDB?",
        ans: [
          { tag: "p", text: "The following extensions are built into AsterionDB and available in the standard installation:" },
          { tag: "li", text: "FFMPEG \u2013 This extension allows us to recognize any multimedia type." },
          { tag: "li", text: "OAuth \u2013 This extension allows us to interact with OAuth servers." },
          { tag: "li", text: "SMTP \u2013 This extension allows us to interact with SMTP servers to enable outbound emails." },
          { tag: "p", text: "Other extensions are currently under development." },
        ],
      },
      {
        q: "Can custom extensions be created?",
        ans: [
          { tag: "p", text: "Yes, contact us to discuss any customized extensions that you envision." },
        ],
      },
      {
        q: "How is advanced data analysis accomplished?",
        ans: [
          { tag: "p", text: "One of the key features that can be enabled by AsterionDB\u2019s plugin and extensibility mechanism is the advanced analysis of unstructured data. If you have a specific data type that needs advanced logic for processing, that logic can be incorporated into a plugin and exposed directly as a function or procedure that can be called by PL/SQL." },
          { tag: "p", text: "Typically, advanced logic is implemented in a library that can be called by external programs. With AsterionDB, a common pattern is to create a read-only file name to access the data, pass the file name to the library and allow the library to open the file and process the data, sending the results back to the caller." },
        ],
      },
    ],
  },
];
