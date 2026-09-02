import React from 'react';
import { Code2, PlayCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SupportPage, SectionHeading, Prose, CodeBlock, Callout, Figure, IMG_BASE, TocItem } from './supportUi';


const COMPANION_VIDEO = 'https://cloud-eval.asteriondb.com/streaming/stream_object?AK2XPYORX65U62T4S26N4J4T3PA9KW1R';

const IMG = `${IMG_BASE}/react-integration-demo`;

const sections: TocItem[] = [
  { id: 'introduction', title: 'Introduction' },
  { id: 'objective', title: 'Objective' },
  { id: 'installation', title: 'Installation' },
  { id: 'connect-instance', title: 'Connect To Your Compute Instance' },
  { id: 'install-demo', title: 'Install the Demonstration Application' },
  { id: 'accessing-app', title: 'Accessing The React Example Application' },
  { id: 'migration-process', title: 'The Migration Process' },
  { id: 'upload-assets', title: 'Upload Assets to AsterionDB' },
  { id: 'modify-tables', title: 'Modify the Tables' },
  { id: 'api-token', title: 'Generate an API Client Token' },
  { id: 'modify-package', title: 'Modify the Package to Generate Weblinks' },
  { id: 'serving-assets', title: 'Serving Secure Assets' },
  { id: 'technical-highlights', title: 'Technical Highlights' },
  { id: 'conclusion', title: 'Conclusion' },
];

const ReactIntegrationDemoPage: React.FC = () => (
  <SupportPage
    breadcrumbTitle="React Integration Demo"
    badge={{ icon: <Code2 className="w-4 h-4" />, label: 'Tutorial' }}
    eyebrow="The AsterionDB Converged Computing Platform"
    title="Migration and Integration Tutorial"
    intro="A React-based example application that shows you how to interface to DbTwig and AsterionDB, and how to migrate an application from file-based to database-oriented access."
    sections={sections}
    ctaSubject="React Integration Demo Help - AsterionDB"
    preToc={
      <>
        <SectionHeading id="companion-video">Watch the Companion Video</SectionHeading>
        {COMPANION_VIDEO ? (
          <div className="my-8 rounded-lg overflow-hidden shadow-md ring-1 ring-gray-200 bg-black">
            <div className="aspect-video w-full">
              <video
                src={COMPANION_VIDEO}
                controls
                playsInline
                preload="metadata"
                className="w-full h-full"
              >
                Your browser does not support playing this video.
              </video>
            </div>
          </div>
        ) : (
          <div className="my-8 aspect-video w-full rounded-lg border-2 border-dashed border-gray-300 bg-gray-50 flex flex-col items-center justify-center text-center p-8">
            <PlayCircle className="w-14 h-14 text-blue-600 mb-4" />
            <p className="text-gray-700 font-semibold">Companion video coming soon</p>
            <p className="text-gray-500 text-sm mt-1">The walkthrough video will appear here once it is available.</p>
          </div>
        )}        
        <div className="my-8 aspect-video w-full rounded-lg border-2 border-dashed border-gray-300 bg-gray-50 flex flex-col items-center justify-center text-center p-8">
          <PlayCircle className="w-14 h-14 text-blue-600 mb-4" />
          <p className="text-gray-700 font-semibold">Companion video coming soon</p>
          <p className="text-gray-500 text-sm mt-1">The walkthrough video will appear here once it is available.</p>
        </div>
      </>
    }
  >
    <SectionHeading id="introduction">Introduction</SectionHeading>
    <Prose>
      This React based example application will show you how to interface to DbTwig and AsterionDB. It will also show you how to
      migrate an application from file-based to database oriented access. The process really is quite simple and if you are already
      familiar with PL/SQL, you&rsquo;ll be able to follow along without any problems at all!
    </Prose>
    <Prose>
      This example program and documentation is oriented for use by individuals that have installed AsterionDB in the Oracle Cloud
      Infrastructure. See the{' '}
      <Link to="/support/getting-started" className="text-blue-700 hover:text-blue-900 underline">Installation and Getting Started Guide</Link>{' '}
      for more information.
    </Prose>
    <Callout variant="note">
      This example focuses on the tasks involved in migrating an existing application. Having a working knowledge of Oracle and
      PL/SQL is a requirement. This example is not suitable for those that are just starting out with the aforementioned
      technologies.
    </Callout>

    <SectionHeading id="objective" sub>Objective</SectionHeading>
    <Prose>
      The objective of this example application is to give you a realistic introduction to DbTwig &amp; AsterionDB. After
      installation, we will start out by accessing the React example application in its unmodified state. We will upload objects to
      AsterionDB, modify the example application and see, with just a few changes, how easy it is to migrate an application.
    </Prose>

    <SectionHeading id="installation">Installation</SectionHeading>
    <Prose>
      In order to install the React example application you will need to gather the appropriate database usernames and passwords.
      You can accept the default values for most prompts.
    </Prose>

    <SectionHeading id="connect-instance" sub>Connect To Your Compute Instance</SectionHeading>
    <Prose>
      If you are installing the example application in the cloud, you will need to connect to your compute instance from your local
      computer using an SSH tunnel. Use the following SSH command:
    </Prose>
    <CodeBlock>{`ssh asterion@your.ip.address -L 8080:localhost:8080 -L 5000:localhost:5000`}</CodeBlock>
    <Prose>This will open up tunnels for ports 8080 and 5000.</Prose>

    <SectionHeading id="install-demo" sub>Install the React/Integration Demonstration Application</SectionHeading>
    <Prose>Here are the commands to execute in order to install the react/integration demonstration application:</Prose>
    <CodeBlock>{`cd /home/asterion/asterion/oracle/dbTwig/examples/admin\n./install.sh`}</CodeBlock>
    <Prose>
      The React example application is designed to run in a stand-alone manner using its own dedicated HTTP port address and
      server. This allows us to isolate the application and keep it from impacting any other production or development systems.
      While connected to your compute node as the &lsquo;asterion&rsquo; user, type in the following commands:
    </Prose>
    <CodeBlock>{`cd /home/asterion/asterion/oracle/dbTwig/examples/reactDemo\n/usr/local/bin/serve -l 5000 -s build`}</CodeBlock>
    <Prose>
      This will run the Node-JS serve program and make the React example application available on port 5000. To access the React
      example application, point your browser to this address:
    </Prose>
    <CodeBlock>{`http://localhost:5000`}</CodeBlock>
    <Callout variant="note">
      If you get a 404 error, it is most likely because you did not change to the reactDemo subdirectory before you ran the serve
      program. There is a configuration file located at
      /home/asterion/asterion/oracle/dbTwig/examples/reactDemo/build/assets/config.js.
    </Callout>

    <SectionHeading id="accessing-app" sub>Accessing The React Example Application</SectionHeading>
    <Prose>
      The React example application is a simple mock-up app that shows the integration of structured and unstructured information.
      The initial screen should look similar to this:
    </Prose>
    <Figure src={`${IMG}/reactDemo-e1738266007839-1024x779.png`} alt="The React demonstration web page" />
    <Prose>
      As you can see, we have structured data (the details of the engine) and unstructured data (PDF report, images) displayed
      together on the webpage. You can also see the raw JSON returned by DbTwig. The JSON data contains file pointers for the PDFs
      and images.
    </Prose>

    <SectionHeading id="migration-process">The Migration Process</SectionHeading>
    <Prose>
      It is useful for you to open up the developer&rsquo;s console in your browser. This will allow you to see the network traffic
      going back and forth between the browser and the server. The React example application makes two calls to DbTwig &mdash; one
      to get all of the maintenance manuals and the other to get the details for a maintenance manual.
    </Prose>
    <Prose>
      Initially, the React example application is setup to serve unstructured data from the file system. Within the example
      database we have a table that has file pointers to the unstructured assets. What we want to do, in brief, is to alter the
      table to carry an object-id and modify the package to return a link to our asset stored in AsterionDB. Pretty
      straightforward actually!
    </Prose>

    <SectionHeading id="upload-assets" sub>Upload Assets to AsterionDB</SectionHeading>
    <Prose>
      Download the PDFs and images to a local directory. Then, using the &lsquo;Upload&rsquo; tab in the AsterionDB web
      application, upload the PDFs and images. Your screen will look similar to the following:
    </Prose>
    <Figure src={`${IMG}/filesUploaded-1024x710.png`} alt="Demo files uploaded to AsterionDB" />
    <Callout variant="tip">
      Note how we have turned on the Object-Id column. This makes it easy for us to copy the Object-Id to the paste buffer.
    </Callout>

    <SectionHeading id="modify-tables" sub>Configure SQL*Developer and Modify the Tables</SectionHeading>
    <Prose>
      If you used the cloud helper script as part of AsterionDB&rsquo;s Getting Started Guide then you will have a copy of the
      database wallet in your cloud-shell&rsquo;s home directory. Download the database wallet file &mdash; wallet.zip &mdash; to a
      local directory on your computer. Create a connection entry for the React Demo schema; the username is dbtwig_example.
    </Prose>
    <Prose>Using SQL*Developer, issue the following SQL statements to modify the React example application&rsquo;s tables:</Prose>
    <CodeBlock>{`alter table maintenance_manuals add object_id varchar2(32) references vault_objects(object_id);\nalter table major_assembly_photos add object_id varchar2(32) references vault_objects(object_id);`}</CodeBlock>
    <Prose>
      Now that we have a column to store our Object-Ids, we can copy over the corresponding values for each PDF and photograph. Be
      sure to match the id value with the corresponding PDF or photo record in the tables.
    </Prose>

    <SectionHeading id="api-token" sub>Generate an AsterionDB API Client Token</SectionHeading>
    <Prose>
      Returning to the AsterionDB web application, we will generate an API Client Token. This allows authorized applications to make
      calls to the AsterionDB API. Navigate to your profile page (i.e. Your User Name &rarr; Manage Profile) and press the API
      Token button. Clicking on the generated token will copy it to your paste buffer. Here&rsquo;s an example of the API Token
      screen:
    </Prose>
    <Figure src={`${IMG}/apiToken-1024x682.png`} alt="The AsterionDB API Token screen" />
    <Prose>
      In SQL*Developer, open up the REACT_EXAMPLE package body and modify the line that declares and sets the value of the
      S_API_TOKEN variable. Here&rsquo;s an example:
    </Prose>
    <CodeBlock>{`s_api_token varchar2(32) := 'BDQYL1XES2YTODAIBIGSJPVEEOYG05C6';`}</CodeBlock>

    <SectionHeading id="modify-package" sub>Modify the Package to Generate Weblinks</SectionHeading>
    <Prose>
      In the REACT_EXAMPLE package body you will see how we have set things up for you so that you only have to uncomment and remove
      a few lines in order to generate weblinks. The first function you will modify is <strong>get_maintenance_manual_detail</strong>.
      Modify the SELECT statement to look like this:
    </Prose>
    <CodeBlock>{`select json_object(
  'manufacturer' is manufacturer,
  'inServiceFrom' is to_char(in_service_from, 'dd-MON-yyyy'),
  'maintenanceDivision' is maintenance_division,
  'revisionNumber' is revision_number,
  'maintenanceManualLink' is generate_object_weblink(object_id),
  'oldMaintenanceManualLink' is maintenance_manual_filename,
  'spreadsheetId' is spreadsheet_id,
  'assemblyPhotos' is get_major_assembly_photos(p_manual_id) format json
  returning clob)
into l_clob
from maintenance_manuals
where manual_id = p_manual_id;`}</CodeBlock>
    <Prose>The second function you will modify is <strong>get_major_assembly_photos</strong>. Modify the SELECT statement to look like this:</Prose>
    <CodeBlock>{`select json_arrayagg(json_object(
  'mediaLink' is generate_object_weblink(object_id),
  'oldMediaLink' is filename) returning clob)
into l_clob
from major_assembly_photos
where manual_id = p_manual_id;`}</CodeBlock>

    <SectionHeading id="serving-assets" sub>The React Example Application &mdash; Serving Secure Assets</SectionHeading>
    <Prose>With just a few changes, the application now serves its unstructured assets securely from AsterionDB:</Prose>
    <Figure src={`${IMG}/reactDemo-e1738266007839-1024x779.png`} alt="The React demo serving secure assets from AsterionDB" />

    <SectionHeading id="technical-highlights">Technical Highlights</SectionHeading>
    <Prose>
      The cycle you just worked through involved making changes to the schema, stored logic and data in the database. You were then
      able to immediately test your changes by navigating to the next record in the web application. Most of your development cycle
      is reduced to making changes to stored logic in the database, re-compiling the logic and re-executing a RESTAPI call.
    </Prose>
    <Prose>
      The DbTwig middle-tier is not only resilient but it also stays out of your way &mdash; it just acts as an interface between the
      presentation and the data layers. The result is decoupled business and presentation logic, built-in hot patching, and
      support for complex JSON documents such as:
    </Prose>
    <CodeBlock>{`{
  "insuredParty": "Vincent Van Gogh",
  "accidentDate": "27-JUL-1890",
  "accidentLocation": "Auvers-sur-Oise, France",
  "deductibleAmount": 9239.29,
  "claimsAdjusterReport": "http://localhost:8080/streaming/stream_object?EUB46IREBLL9MKPTCIYX5W5JFLBJJ7HO",
  "oldClaimsAdjusterReport": "assets/pdfs/vanGogh.pdf",
  "claimPhotos": [
    {
      "mediaUrl": "http://localhost:8080/streaming/stream_object?UX5W49RRLA42LUCI8EJQLL8KZBZ1JHAL",
      "oldMediaUrl": "assets/images/vincentVanGogh_1.jpg"
    }
  ]
}`}</CodeBlock>

    <SectionHeading id="conclusion">Conclusion</SectionHeading>
    <Prose className="mb-0">
      For additional information and documentation, please refer to our{' '}
      <a href="https://cloud-eval.asteriondb.com/objectVault/usersGuide" target="_blank" rel="noopener noreferrer" className="text-blue-700 hover:text-blue-900 underline">
        AsterionDB User&rsquo;s Guide
      </a>{' '}
      (opens in a new window).
    </Prose>
  </SupportPage>
);

export default ReactIntegrationDemoPage;
