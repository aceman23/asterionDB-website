import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, ExternalLink, Info, Lightbulb, AlertTriangle, ChevronRight, PlayCircle } from 'lucide-react';

const IMG = '/images/support/getting-started';

// To enable the companion walkthrough video, drop the file into the /public
// folder (e.g. /public/videos/getting-started.mp4) and set COMPANION_VIDEO
// to its path from the site root (e.g. "/videos/getting-started.mp4").
const COMPANION_VIDEO = 'https://cloud-eval.asteriondb.com/streaming/stream_object?AK2XPYORX65U62T4S26N4J4T3PA9KW1R';
const COMPANION_VIDEO_POSTER = `${IMG}/marketplaceListing-1024x740.png`;

interface Section {
  id: string;
  title: string;
}

const sections: Section[] = [
  { id: 'introduction', title: 'Introduction' },
  { id: 'objective', title: 'Objective' },
  { id: 'prerequisites', title: 'Prerequisites' },
  { id: 'overview', title: 'Overview' },
  { id: 'installation-process', title: 'The Installation Process' },
  { id: 'create-database', title: 'Create an Autonomous Database' },
  { id: 'cloud-shell', title: 'Open up the Oracle Cloud Shell' },
  { id: 'helper-script', title: 'Download and Run the Cloud Helper Script' },
  { id: 'compute-instance', title: 'Create the AsterionDB Compute Instance' },
  { id: 'connect-instance', title: 'Connect to the Compute Instance' },
  { id: 'install-cli', title: 'Install the Oracle Command Line Interface' },
  { id: 'load-balancer', title: 'Setup the Load Balancer' },
  { id: 'check-load-balancer', title: 'Check the Load Balancer Installation' },
  { id: 'ssh-tunnel', title: 'Connect Using an SSH Tunnel' },
  { id: 'complete-installation', title: 'Complete the AsterionDB Installation' },
  { id: 'troubleshooting', title: 'What To Do If Something Goes Wrong' },
  { id: 'production-access', title: 'Accessing Your Production Installation' },
  { id: 'conclusion', title: 'Conclusion' },
];

const Callout: React.FC<{ variant?: 'note' | 'tip' | 'warning'; children: React.ReactNode }> = ({
  variant = 'note',
  children,
}) => {
  const styles = {
    note: { border: 'border-blue-200', bg: 'bg-blue-50', icon: <Info className="w-5 h-5 text-blue-600" />, label: 'Note' },
    tip: { border: 'border-emerald-200', bg: 'bg-emerald-50', icon: <Lightbulb className="w-5 h-5 text-emerald-600" />, label: 'Power-User Tip' },
    warning: { border: 'border-amber-200', bg: 'bg-amber-50', icon: <AlertTriangle className="w-5 h-5 text-amber-600" />, label: 'Important' },
  }[variant];

  return (
    <div className={`flex gap-3 rounded-lg border ${styles.border} ${styles.bg} p-4 my-6`}>
      <div className="flex-shrink-0 mt-0.5">{styles.icon}</div>
      <div className="text-gray-700 text-sm leading-relaxed">{children}</div>
    </div>
  );
};

const CodeBlock: React.FC<{ children: string }> = ({ children }) => (
  <pre className="bg-slate-900 text-slate-100 rounded-lg p-4 my-6 overflow-x-auto text-sm leading-relaxed">
    <code>{children}</code>
  </pre>
);

const Figure: React.FC<{ src: string; alt: string; href?: string }> = ({ src, alt, href }) => {
  const image = (
    <img
      src={src}
      alt={alt}
      className="w-full rounded-lg border border-gray-200 shadow-sm"
      loading="lazy"
    />
  );
  return (
    <figure className="my-8">
      {href ? (
        <a href={href} target="_blank" rel="noopener noreferrer" className="block hover:opacity-95 transition-opacity">
          {image}
        </a>
      ) : (
        image
      )}
      <figcaption className="text-center text-sm text-gray-500 mt-3">{alt}</figcaption>
    </figure>
  );
};

const SectionHeading: React.FC<{ id: string; children: React.ReactNode; sub?: boolean }> = ({ id, children, sub }) => (
  <h2
    id={id}
    className={`scroll-mt-24 font-bold text-gray-900 ${sub ? 'text-2xl mt-12 mb-4' : 'text-3xl mt-16 mb-6'}`}
  >
    {children}
  </h2>
);

const GettingStartedPage: React.FC = () => {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 text-white relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-16 left-10 w-32 h-32 bg-blue-600 rounded-full opacity-10 animate-float"></div>
          <div className="absolute bottom-16 right-20 w-24 h-24 bg-blue-500 rounded-full opacity-20 animate-float" style={{ animationDelay: '2s' }}></div>
        </div>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative">
          <div className="flex items-center text-sm text-blue-200 mb-6">
            <Link to="/resources" className="hover:text-white transition-colors">Resources</Link>
            <ChevronRight className="w-4 h-4 mx-1" />
            <span>Support</span>
            <ChevronRight className="w-4 h-4 mx-1" />
            <span className="text-white">Getting Started</span>
          </div>
          <div className="inline-flex items-center bg-blue-800/60 border border-blue-500/40 rounded-full px-4 py-2 mb-6">
            <BookOpen className="w-4 h-4 mr-2 text-blue-200" />
            <span className="text-blue-100 font-medium text-sm">Installation Guide</span>
          </div>
          <p className="text-blue-200 uppercase tracking-wide text-sm font-semibold mb-3">
            The AsterionDB Converged Computing Platform
          </p>
          <h1 className="text-4xl lg:text-5xl font-bold leading-tight mb-6">
            Getting Started with AsterionDB<sup className="text-2xl">&reg;</sup>
          </h1>
          <p className="text-xl text-blue-100 leading-relaxed max-w-3xl">
            Available on the Oracle Cloud Marketplace. This guide walks you through installing AsterionDB
            on the Oracle Cloud Free Tier &mdash; experienced users can be up and running in about 20 minutes.
          </p>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Marketplace */}
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Available on the Oracle Cloud Marketplace</h2>
          <p className="text-gray-600 mb-2">Click the image to open our marketplace listing in a new window.</p>
        </div>
        <Figure
          src={`${IMG}/marketplaceListing-1024x740.png`}
          alt="AsterionDB Zero Trust Software Development Platform Marketplace Listing"
          href="https://cloudmarketplace.oracle.com/marketplace/app/asterionDB-zero-trust-platform"
        />

        {/* Companion Video */}
        <SectionHeading id="companion-video">Watch the Companion Video</SectionHeading>
        <p className="text-gray-700 leading-relaxed">
          We stream content to our website directly from an AsterionDB server located in Ashburn, Virginia. It&rsquo;s super simple.
        </p>
        <Callout variant="note">
          This video references Oracle&rsquo;s FreeTier Load Balancer. That offering has been replaced by load balancers with
          flexible bandwidth capabilities. Be sure to specify 10Mbps for minimum and maximum bandwidth values to select the
          FreeTier load balancer.
        </Callout>
        {/* Companion video — set COMPANION_VIDEO at the top of this file to a
            path in /public (e.g. "/videos/getting-started.mp4") to enable playback */}
        {COMPANION_VIDEO ? (
          <div className="my-8 rounded-lg overflow-hidden shadow-md ring-1 ring-gray-200 bg-black">
            <div className="aspect-video w-full">
              <video
                src={COMPANION_VIDEO}
                poster={COMPANION_VIDEO_POSTER}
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

        {/* Table of Contents */}
        <div className="my-12 rounded-xl border border-gray-200 bg-gray-50 p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Table of Contents</h2>
          <ol className="grid sm:grid-cols-2 gap-x-8 gap-y-2 list-none">
            {sections.map((s, i) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="flex items-start gap-2 text-blue-700 hover:text-blue-900 transition-colors">
                  <span className="text-gray-400 font-mono text-sm mt-0.5">{String(i + 1).padStart(2, '0')}</span>
                  <span className="text-sm">{s.title}</span>
                </a>
              </li>
            ))}
          </ol>
        </div>

        <article className="prose-custom">
          {/* Introduction */}
          <SectionHeading id="introduction">Introduction</SectionHeading>
          <p className="text-gray-700 leading-relaxed mb-4">
            The purpose of this Getting Started Guide is to show you how easy it is to install AsterionDB. You can use
            AsterionDB with Oracle&rsquo;s Always Free product offerings. This provides a powerful platform for individual use,
            evaluation, prototyping and software development. Oracle provides an Autonomous Database, 20GB of database storage,
            a compute instance and a load balancer in their Always Free tier.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            Getting started with AsterionDB on the Oracle Cloud Marketplace is easy. Experienced users can have a system up and
            running within 20 minutes.
          </p>
          <p className="text-gray-700 leading-relaxed">
            For those that are new to the Oracle Cloud Infrastructure, AsterionDB is a great way to start learning.
          </p>

          {/* Objective */}
          <SectionHeading id="objective" sub>Objective</SectionHeading>
          <p className="text-gray-700 leading-relaxed mb-4">
            This guide will walk you through the process of installing AsterionDB. The documentation includes instructions on
            creating a load balancer with secure SSL communication enabled using a DNS entry that you control. This process uses
            CertBot from LetsEncrypt, a popular certificate manager available for Linux. If you are unable to enroll a DNS entry
            you can still use AsterionDB with an SSH tunnel but this requires a higher level of expertise. Instructions for this
            are provided as well.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            The installation will utilize the Oracle Cloud Free Tier. AsterionDB fits perfectly within the limitations of the
            Oracle Cloud Free Tier.
          </p>
          <p className="text-gray-700 leading-relaxed">
            We will use an autonomous database, load balancer and a compute instance. By following this guide, the installation
            will be accessible on the public internet via the HTTPS protocol or by using SSH and a tunnel. At no time will the
            installation be accessible via insecure means.
          </p>
          <Callout variant="warning">
            The resulting AsterionDB installation is intended for personal use and is not rated or supported for large scale
            production settings.
          </Callout>

          {/* Prerequisites */}
          <SectionHeading id="prerequisites" sub>Prerequisites</SectionHeading>
          <p className="text-gray-700 leading-relaxed mb-4">
            These prerequisites will give you a good understanding of what to know in advance in order to install and use
            AsterionDB.
          </p>
          <Callout variant="tip">
            Most of the steps are pretty simple but we don&rsquo;t want to turn anyone away for lack of understanding. So, please
            feel free to reach out to us for help on your initial installation.
          </Callout>
          <p className="text-gray-700 leading-relaxed mb-4">
            This guide presumes that you have already created an account in the Oracle Cloud Infrastructure. Access the following
            link to create your account if you have not done so already:{' '}
            <a href="https://www.oracle.com/cloud/free/" target="_blank" rel="noopener noreferrer" className="text-blue-700 hover:text-blue-900 underline">
              https://www.oracle.com/cloud/free/
            </a>
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            We will be working with the Oracle Autonomous Database and a corresponding AsterionDB Compute Instance. The compute
            instance runs all of the AsterionDB framework components as well as a JavaScript web application served by Nginx.
          </p>
          <Callout variant="note">
            For Internet access, you must have access to a domain in which you can enroll a DNS entry to point to your compute
            instance. This is usually accomplished through a domain registrar where you use a webform to associate an IP address
            with a domain name (i.e. asteriondb.your-company-name.com). Instructions for making this entry are beyond the scope of
            this document. It is a prerequisite that you have the ability to create a domain name for your AsterionDB installation
            if you will be accessing the system over the public internet.
          </Callout>
          <p className="text-gray-700 leading-relaxed mb-3">
            You should also be familiar with common, simple power-user tasks such as:
          </p>
          <ul className="list-disc pl-6 text-gray-700 leading-relaxed mb-4 space-y-1">
            <li>Downloading a file to a known location</li>
            <li>Accessing a file using a file browser or the command line</li>
            <li>Changing file permissions and properties</li>
            <li>SSH</li>
            <li>Copying and pasting text</li>
            <li>Installing software applications</li>
            <li>Using Windows Powershell if necessary</li>
          </ul>
          <p className="text-gray-700 leading-relaxed">
            Finally, you should have some appropriate evaluation content to upload into AsterionDB such as a few photographs and
            PDF documents. Nothing too big or extensive &mdash; just enough to get yourself going.
          </p>

          {/* Overview */}
          <SectionHeading id="overview" sub>Overview</SectionHeading>
          <p className="text-gray-700 leading-relaxed mb-3">The general outline of steps we will be taking are:</p>
          <ul className="list-disc pl-6 text-gray-700 leading-relaxed space-y-1">
            <li>Create an Autonomous Database</li>
            <li>Open up the Cloud Shell</li>
            <li>Download and run the helper script</li>
            <li>Create a compute instance</li>
            <li>Connect to the compute instance</li>
            <li>Setup OCI CLI</li>
            <li>Run the load balancer setup script</li>
            <li>Update the configuration settings</li>
            <li>Apply the configuration settings</li>
            <li>Access your production system</li>
          </ul>

          {/* Installation Process */}
          <SectionHeading id="installation-process">The Installation Process</SectionHeading>
          <p className="text-gray-700 leading-relaxed">
            Here are the steps we will take to install The AsterionDB Digital Bunker.
          </p>

          {/* Create Database */}
          <SectionHeading id="create-database" sub>Create an Autonomous Database</SectionHeading>
          <p className="text-gray-700 leading-relaxed mb-4">
            Oracle Cloud Infrastructure provides a wizard that will walk you through the steps to create an Autonomous database.
            AsterionDB is compatible with both versions of Autonomous &mdash; Transaction Processing and Data Warehouse. If you are
            just getting started, you can choose either one for now.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            The &lsquo;Create an Autonomous&rsquo; link is located on the main OCI page&rsquo;s Get Started tab, in the Launch
            Resources section. Be sure to select the Always Free configuration as shown in the following screen shot.
          </p>
          <Figure src={`${IMG}/createAutonomousDB.png`} alt="Creating an Always Free Autonomous Database in the Oracle Cloud" />
          <p className="text-gray-700 leading-relaxed">
            You will also need to provide a password for the ADMIN account. Oracle enforces strict passwords so you may want to
            save your password in a text file for quick and easy reference &mdash; you&rsquo;re going to need it.
          </p>

          {/* Cloud Shell */}
          <SectionHeading id="cloud-shell" sub>Open up the Oracle Cloud Shell</SectionHeading>
          <p className="text-gray-700 leading-relaxed mb-4">
            The OCI provides a built-in Cloud Shell that you can use to access the AsterionDB compute instance. Press the little
            console icon towards the top right side of the Oracle Console to open up the Cloud Shell. The Cloud Shell opens up in
            the bottom third of your browser screen as shown in this screenshot:
          </p>
          <Figure src={`${IMG}/openedCloudShell.png`} alt="The Oracle Cloud Shell opened at the bottom of the browser" />

          {/* Helper Script */}
          <SectionHeading id="helper-script" sub>Download and Run the AsterionDB Cloud Helper Script</SectionHeading>
          <p className="text-gray-700 leading-relaxed mb-4">
            We deliver a cloud installation helper script using Podman/Docker that you will run from the Cloud Shell. This helper
            script will perform some initial setup actions on the compute instance and install the wallet that enables connections
            to the database. Here is the Podman command to get the helper script:
          </p>
          <CodeBlock>{`podman container run --rm asteriondb/install helper | bash -s`}</CodeBlock>
          <p className="text-gray-700 leading-relaxed mb-4">
            The helper script will be downloaded to your home directory. Run the helper script from your Cloud Shell command
            prompt:
          </p>
          <CodeBlock>{`./helper.sh`}</CodeBlock>
          <p className="text-gray-700 leading-relaxed mb-4">
            The helper script will first ask you for your database OCID. A link is provided in the General Information section that
            allows you to easily copy the OCID.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            The helper script will then download the database wallet and check for existence of an RSA key-pair in the local Cloud
            Shell. If an RSA key-pair does not exist, one will be created for you with no password.
          </p>
          <p className="text-gray-700 leading-relaxed">
            The helper script will display your public key and instruct you to create your AsterionDB Compute Instance.
          </p>

          {/* Compute Instance */}
          <SectionHeading id="compute-instance" sub>Create the AsterionDB Compute Instance</SectionHeading>
          <p className="text-gray-700 leading-relaxed mb-4">
            An installable image for the compute instance is located in the Oracle Cloud Marketplace. Navigate to Cloud
            Marketplace &rarr; All Applications and select AsterionDB in the publisher drop-down.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            Click on the entry for the AsterionDB Zero Trust Platform and then click the Launch Instance button to start the
            creation process of a compute instance from the marketplace image.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            Select your desired shape by pressing the Change Shape button. If you intend to use a free-tier compute instance, you
            will have to select the appropriate availability domain when selecting the shape; free-tier compute instances are not
            available in all availability domains. Furthermore, the free-tier shape is only available in the Specialty and Previous
            Generation shape series.
          </p>
          <Figure src={`${IMG}/computeInstanceImageAndShape.png`} alt="Selecting the compute instance image and shape" />
          <p className="text-gray-700 leading-relaxed mb-4">
            As mentioned, the Cloud Shell has printed out your public key. Paste the Cloud Shell&rsquo;s public key in the section
            Add SSH Keys:
          </p>
          <Figure src={`${IMG}/settingSSHKey.png`} alt="Adding the Cloud Shell public SSH key to the compute instance" />
          <Callout variant="tip">
            Add another key and paste the public RSA key from your local computer, if you have one. You will then be able to connect
            to the compute instance from your local computer.
          </Callout>
          <p className="text-gray-700 leading-relaxed mb-4">
            Press the Create button to initiate the creation of the compute instance. Instance creation only takes a few minutes.
            Your screen will look like this after pressing the create button:
          </p>
          <Figure src={`${IMG}/computeInstanceCooking.png`} alt="The compute instance being provisioned after pressing Create" />
          <p className="text-gray-700 leading-relaxed mb-4">
            The IP address will become available and then the screen will turn green. Wait another two minutes or so for the
            startup process to fully complete and then return to the helper script running in the Cloud Shell. It will ask you to
            paste the IP address. When the IP address is available there will also be a link that will allow you to easily copy the
            value.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Press Enter once more, after waiting a sufficient amount of time for the compute instance&rsquo;s startup process to
            finish (approximately 3 minutes) in order to complete the setup process.
          </p>

          {/* Connect to Instance */}
          <SectionHeading id="connect-instance" sub>Connect to the Compute Instance</SectionHeading>
          <p className="text-gray-700 leading-relaxed mb-4">
            These steps are to be taken if you intend to place your AsterionDB installation on the Web. Your alternative is to use
            SSH with a tunnel. See the section{' '}
            <a href="#ssh-tunnel" className="text-blue-700 hover:text-blue-900 underline">Connect Using an SSH Tunnel</a>{' '}
            for more information.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            From the Oracle Cloud Shell, type the following command to connect to your compute instance:
          </p>
          <CodeBlock>{`ssh asterion@ip.address`}</CodeBlock>

          {/* Install CLI */}
          <SectionHeading id="install-cli" sub>Install the Oracle Command Line Interface (CLI)</SectionHeading>
          <Callout variant="note">
            We do not pre-install the Oracle CLI for security reasons. Please observe appropriate security procedures for user API
            keys on a compute node.
          </Callout>
          <p className="text-gray-700 leading-relaxed mb-4">
            In order to create the load balancer in the next step, you will need to install the Oracle CLI. Execute the following
            command:
          </p>
          <CodeBlock>{`sudo yum install -y python36-oci-cli`}</CodeBlock>
          <p className="text-gray-700 leading-relaxed mb-4">Run the CLI setup process with the following command:</p>
          <CodeBlock>{`oci setup config`}</CodeBlock>
          <Callout variant="tip">
            The process described below creates and uploads an API key. If you already have an API key and know how to setup the
            CLI, you can skip this step.
          </Callout>
          <p className="text-gray-700 leading-relaxed mb-3">The CLI setup process will ask you to provide/confirm the following:</p>
          <ul className="list-disc pl-6 text-gray-700 leading-relaxed mb-4 space-y-1">
            <li>The location of the config file (accept the default)</li>
            <li>Your user OCID &mdash; Navigate to Identity &amp; Security &rarr; Users and select your username to find your OCID</li>
            <li>Your tenancy&rsquo;s OCID &mdash; Navigate to Governance &amp; Administration &rarr; Tenancy Details to find your tenancy&rsquo;s OCID</li>
            <li>Your region</li>
          </ul>
          <p className="text-gray-700 leading-relaxed mb-4">
            Accept the default values for the remaining prompts (key location, password etc).
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            When the setup process completes you will upload your public API key to the OCI. Type (cat) out the API key
            (/home/asterion/.oci/oci_api_key_pub.pem) and copy the value into the paste buffer. Be careful that you do not copy any
            extraneous characters!
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            There are two different ways to add an API key, depending upon how your Oracle Cloud account has been provisioned. One
            way is to navigate to Identity &amp; Security &rarr; Users and select your username. The other is to click on the
            &lsquo;Profile&rsquo; icon at the far right and select &lsquo;My Profile&rsquo;. Here&rsquo;s a screenshot:
          </p>
          <Figure src={`${IMG}/myProfile-1.png`} alt="Opening My Profile from the Oracle Console" />
          <p className="text-gray-700 leading-relaxed mb-4">Then select API Keys and press the Add API Key button.</p>
          <Figure src={`${IMG}/addApiKey.png.png`} alt="Adding an API key in the Oracle Console" />
          <p className="text-gray-700 leading-relaxed mb-4">
            Paste your public API key and add the value. The OCI will display your CLI configuration file settings. These settings
            were already made by the &lsquo;oci setup config&rsquo; process so you can ignore the screen and complete the setup.
          </p>
          <Figure src={`${IMG}/saveApiKey.png`} alt="Pasting the public API key and saving the configuration" />
          <p className="text-gray-700 leading-relaxed mb-4">You can test your CLI setup by typing the following command:</p>
          <CodeBlock>{`oci iam compartment list`}</CodeBlock>

          {/* Load Balancer */}
          <SectionHeading id="load-balancer" sub>Setup the Load Balancer (for public access)</SectionHeading>
          <p className="text-gray-700 leading-relaxed mb-4">
            These steps are to be taken if you intend to place your AsterionDB installation on the Web. Your alternative is to use
            SSH with a tunnel. See the section{' '}
            <a href="#ssh-tunnel" className="text-blue-700 hover:text-blue-900 underline">Connect Using an SSH Tunnel</a>{' '}
            for more information.
          </p>
          <p className="text-gray-700 leading-relaxed mb-3">
            We provide you with a script to assist in setting up a regional load balancer. You will need the following information
            to run the script:
          </p>
          <ul className="list-disc pl-6 text-gray-700 leading-relaxed mb-4 space-y-1">
            <li>Your domain name (i.e. asteriondb.your-company-name.com)</li>
            <li>Your email address (required for Let&rsquo;s Encrypt enrollment, so they can send you notices if necessary)</li>
            <li>The compartment OCID that the load balancer will be placed in</li>
            <li>The VCN regional subnet OCID that the load balancer will be created in &mdash; take note that the subnet is located under your VCN</li>
          </ul>
          <p className="text-gray-700 leading-relaxed mb-4">
            You will also have to enroll the load balancer&rsquo;s IP address in your DNS table. (Note: a description for this step
            is beyond the scope of this document)
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">Run the script by typing the following at the command prompt:</p>
          <CodeBlock>{`cd ~/asterion/oracle/admin/setupLoadBalancer\n./setupLoadBalancer.sh`}</CodeBlock>
          <p className="text-gray-700 leading-relaxed mb-4">
            The setup script will ask you for the information listed above and ask you to select the load balancer shape. If you are
            using AsterionDB with Oracle&rsquo;s Always Free Tier you can select the default value for minimum and maximum
            bandwidth, 10Mbs.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            The script will pause after initially creating the load balancer and assigning a public IP address. You will use your
            internet registrar&rsquo;s webform to associate your AsterionDB website address (i.e. asteriondb.your-company-name.com)
            with the load balancer&rsquo;s public internet address.
          </p>
          <Callout variant="warning">
            A proper DNS entry is required. The load balancer setup process will fail at the SSL Certificate step if the DNS entry
            is not available.
          </Callout>

          {/* Check Load Balancer */}
          <SectionHeading id="check-load-balancer" sub>Check the Load Balancer Installation</SectionHeading>
          <p className="text-gray-700 leading-relaxed mb-4">
            At this point you will be able to bring up the AsterionDB pre-installation web page to verify that the load balancer,
            compute instance and Nginx are setup properly. Navigate to your load balancer&rsquo;s DNS name (e.g.
            asteriondb.your-company-name.com). You should get the following screen:
          </p>
          <Figure src={`${IMG}/preInstallPage.png`} alt="The AsterionDB pre-installation web page" />
          <p className="text-gray-700 leading-relaxed">
            Verify that the SSL certificate and HTTP redirect are properly working. Some browsers may require you to manually
            specify HTTP and port 80 in order to check HTTPS redirect (i.e. http://asteriondb.your-company-name.com:80).
          </p>

          {/* SSH Tunnel */}
          <SectionHeading id="ssh-tunnel" sub>Connect Using an SSH Tunnel</SectionHeading>
          <p className="text-gray-700 leading-relaxed mb-4">
            If you are unable to register a DNS entry and instead must use an SSH tunnel to access your AsterionDB installation,
            please follow these steps.
          </p>
          <p className="text-gray-700 leading-relaxed mb-3">
            First, you will need to enable your local computer so that it can connect to the compute instance with SSH. You can do
            one of two things:
          </p>
          <ul className="list-disc pl-6 text-gray-700 leading-relaxed mb-4 space-y-1">
            <li>Download your Oracle Cloud Shell&rsquo;s private ssh-key and install it on your local computer. This is the power-user move.</li>
            <li>
              Generate an ssh-key pair on your local computer and upload the public key to the compute instance. Please see this{' '}
              <a href="https://docs.oracle.com/en-us/iaas/Content/Compute/Tasks/accessinginstance.htm" target="_blank" rel="noopener noreferrer" className="text-blue-700 hover:text-blue-900 underline">
                Oracle Documentation Link
              </a>{' '}
              (opens in a new window) for information on how to configure your local computer for SSH access.
            </li>
          </ul>
          <p className="text-gray-700 leading-relaxed mb-4">With SSH configured you can now connect using the following command:</p>
          <CodeBlock>{`ssh asterion@compute.node.ip.address -L 8080:localhost:8080`}</CodeBlock>
          <p className="text-gray-700 leading-relaxed">Note: you may need to add an option to specify the SSH key.</p>

          {/* Complete Installation */}
          <SectionHeading id="complete-installation" sub>Complete the AsterionDB Installation</SectionHeading>
          <p className="text-gray-700 leading-relaxed mb-4">
            You are now ready for the final step &mdash; installing AsterionDB in your database and starting up the services.
          </p>
          <p className="text-gray-700 leading-relaxed mb-3">
            The first step is to update the installation configuration file. You will need to know the following:
          </p>
          <ul className="list-disc pl-6 text-gray-700 leading-relaxed mb-4 space-y-1">
            <li>Your DBA username (e.g. ADMIN)</li>
            <li>Your DBA password</li>
            <li>Your domain name &mdash; the default is localhost:8080 but you will want to use your domain name (e.g. asteriondb.your-company-name.com)</li>
          </ul>
          <p className="text-gray-700 leading-relaxed mb-3">The script will also prompt you to supply or confirm the following values:</p>
          <ul className="list-disc pl-6 text-gray-700 leading-relaxed mb-4 space-y-1">
            <li>The database type (defaults to Autonomous)</li>
            <li>The database name</li>
            <li>The schema user name to use to hold the AsterionDB installation (defaults to asteriondb_dgbunker)</li>
            <li>A password to use for the schema user</li>
            <li>Confirm the use of SSL</li>
            <li>The application level user name to use as the administrator of the AsterionDB installation (defaults to asteriondb_admin but it can be any name you want, even yours)</li>
            <li>A password to use for the application level user</li>
          </ul>
          <p className="text-gray-700 leading-relaxed mb-4">Use this command to update the installation configuration file:</p>
          <CodeBlock>{`cd ~/asterion/oracle/admin\n./updateConfig.sh`}</CodeBlock>
          <p className="text-gray-700 leading-relaxed mb-4">
            You can rerun the update script if you feel that you have entered a value (i.e. your password) incorrectly.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            The final step will install the database schema objects and start the AsterionDB services (i.e. DbTwig, DbObscura &amp;
            DbStreamer). To complete the installation use the following command:
          </p>
          <CodeBlock>{`./applyConfig.sh`}</CodeBlock>

          {/* Troubleshooting */}
          <SectionHeading id="troubleshooting" sub>What To Do If Something Goes Wrong</SectionHeading>
          <p className="text-gray-700 leading-relaxed mb-4">
            This installation process is fairly straightforward and there should not be too many ways in which things can fail.
            Most failures can be attributed to an improper network setup (regional subnets only), copy/paste errors, invalid
            passwords and so forth.
          </p>
          <Callout variant="note">
            <p className="mb-2">If necessary, you can delete the appropriate component (e.g. load balancer, compute node) and start over.</p>
            <p className="mb-2">If an error occurs in the apply step, you may have to delete the schema users. The default user names that you will have to drop are:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>asteriondb_dgbunker</li>
              <li>asteriondb_runtime</li>
              <li>dbtwig</li>
              <li>dbtwig_listener</li>
            </ul>
          </Callout>

          {/* Production Access */}
          <SectionHeading id="production-access" sub>Accessing Your Production AsterionDB Installation</SectionHeading>
          <p className="text-gray-700 leading-relaxed mb-4">
            You can now return to the browser window that you used to check the load balancer or otherwise navigate to your domain
            name (e.g. asteriondb.your-company-name.com or localhost:8080) to access the AsterionDB Web Application. You will be
            presented with a login screen:
          </p>
          <Figure src={`${IMG}/loginScreen.png`} alt="The AsterionDB Web Application login screen" />
          <p className="text-gray-700 leading-relaxed mb-4">
            Login to AsterionDB using your application-level user name (i.e. asteriondb_admin) and your password. The main screen
            for the AsterionDB Web Application will appear. When you first enter the web application you will be placed on the
            &lsquo;Search&rsquo; tab. As you can see, there is no content yet.
          </p>
          <Figure src={`${IMG}/mainScreen.png`} alt="The main AsterionDB Web Application screen on the Search tab" />
          <p className="text-gray-700 leading-relaxed mb-4">Click on the &lsquo;Upload&rsquo; tab:</p>
          <Figure src={`${IMG}/uploadTab.png`} alt="The Upload tab in the AsterionDB Web Application" />
          <p className="text-gray-700 leading-relaxed mb-3">
            When running against an Autonomous Database the following object (file) types will be enabled by default:
          </p>
          <ul className="list-disc pl-6 text-gray-700 leading-relaxed mb-4 space-y-1">
            <li>Audio</li>
            <li>Images</li>
            <li>PDFs</li>
            <li>Videos</li>
            <li>Archives</li>
            <li>Text</li>
          </ul>
          <p className="text-gray-700 leading-relaxed mb-4">
            Use the &lsquo;Select Files&rsquo; button or drag-and-drop some content into the system:
          </p>
          <Figure src={`${IMG}/contentUploaded.png`} alt="Content uploaded into AsterionDB" />
          <p className="text-gray-700 leading-relaxed mb-4">
            Double-Click on an object and then select the viewer tab (for an object that can be displayed, like a PDF):
          </p>
          <Figure src={`${IMG}/contentViewer.png`} alt="Viewing an uploaded object in AsterionDB" />

          {/* Conclusion */}
          <SectionHeading id="conclusion">Conclusion</SectionHeading>
          <p className="text-gray-700 leading-relaxed mb-6">
            Thank you for taking the time to work through this installation guide. For additional information and documentation,
            please refer to our Users Guide located here (opens in a new window):{' '}
            <a href="https://cloud-eval.asteriondb.com/objectVault/usersGuide" target="_blank" rel="noopener noreferrer" className="text-blue-700 hover:text-blue-900 underline inline-flex items-center">
              AsterionDB User&rsquo;s Guide <ExternalLink className="w-4 h-4 ml-1" />
            </a>
          </p>
        </article>

        {/* Footer CTA */}
        <div className="mt-16 rounded-xl bg-gradient-to-br from-blue-900 to-blue-700 text-white p-8 text-center">
          <h2 className="text-2xl font-bold mb-3">Need a hand with your installation?</h2>
          <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
            Most steps are simple, but we&rsquo;re happy to help you get up and running. Reach out and we&rsquo;ll walk you
            through it.
          </p>
          <a
            href="mailto:sales@asteriondb.com?subject=Getting Started Help - AsterionDB&body=I would like some help installing AsterionDB.%0D%0A%0D%0AName: %0D%0AOrganization: %0D%0AEmail: "
            className="inline-flex items-center bg-white text-blue-900 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-all duration-300"
          >
            Contact Support
          </a>
        </div>
      </div>
    </div>
  );
};

export default GettingStartedPage;
