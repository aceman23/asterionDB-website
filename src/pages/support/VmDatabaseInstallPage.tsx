import React from 'react';
import { Server } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SupportPage, SectionHeading, Prose, Bullets, CodeBlock, Callout, TocItem } from './supportUi';

const sections: TocItem[] = [
  { id: 'introduction', title: 'Introduction' },
  { id: 'objective', title: 'Objective' },
  { id: 'prerequisites', title: 'Prerequisites' },
  { id: 'overview', title: 'Overview' },
  { id: 'installation-process', title: 'The Installation Process' },
  { id: 'gather-db-info', title: 'Gather Required Database Information' },
  { id: 'create-instance', title: 'Create the Compute Instance' },
  { id: 'establish-connection', title: 'Establish Connection to Database' },
  { id: 'env-vars', title: 'Set TWO_TASK and ORACLE_SID' },
  { id: 'pdb-config', title: 'Run the PDB Configuration Script' },
  { id: 'update-settings', title: 'Update the Installation Settings' },
  { id: 'apply-config', title: 'Apply the Configuration' },
  { id: 'troubleshooting', title: 'What To Do If Something Goes Wrong' },
  { id: 'production-access', title: 'Accessing Your Production Installation' },
  { id: 'conclusion', title: 'Conclusion' },
];

const VmDatabaseInstallPage: React.FC = () => (
  <SupportPage
    breadcrumbTitle="OCI Install (Non-Autonomous)"
    badge={{ icon: <Server className="w-4 h-4" />, label: 'Installation Guide' }}
    eyebrow="The AsterionDB Converged Computing Platform"
    title={<>OCI Installation &mdash; Non-Autonomous Database</>}
    intro="Install AsterionDB in Oracle Cloud Infrastructure using a non-autonomous database such as Oracle XE. This guide is written for experienced Oracle database users and system administrators."
    sections={sections}
    ctaSubject="Non-Autonomous Install Help - AsterionDB"
  >
    <SectionHeading id="introduction">Introduction</SectionHeading>
    <Prose>
      The purpose of this guide is to show you how to install AsterionDB in OCI when using a non-autonomous database (e.g.
      Oracle XE). Our installation process is designed to be familiar to experienced Oracle database users and system
      administrators. Please reach out to us if you need additional assistance.
    </Prose>
    <Prose>
      If you are just getting started, you may want to check out the{' '}
      <Link to="/support/getting-started" className="text-blue-700 hover:text-blue-900 underline">Getting Started Installation Guide</Link>{' '}
      first, which details how to install AsterionDB in Oracle Cloud Infrastructure using the Autonomous Database. It provides
      a bit more detail and context.
    </Prose>

    <SectionHeading id="objective" sub>Objective</SectionHeading>
    <Prose>
      This guide will walk you through the process of installing AsterionDB. The documentation does not include instructions on
      creating a load balancer nor does it detail the process of properly exposing AsterionDB on the internet with an SSL
      certificate. Refer to the{' '}
      <Link to="/support/getting-started" className="text-blue-700 hover:text-blue-900 underline">Getting Started Guide</Link>{' '}
      for more information on configuring a load balancer.
    </Prose>

    <SectionHeading id="prerequisites" sub>Prerequisites</SectionHeading>
    <Prose>These prerequisites will give you a good understanding of what you need to know in advance in order to install and use AsterionDB.</Prose>
    <Callout variant="tip">
      Most of the steps are pretty simple but we don&rsquo;t want to turn anyone away for lack of understanding. So, please feel
      free to reach out to us for help on your initial installation.
    </Callout>
    <Prose>
      AsterionDB has a very simple set of prerequisites, starting with an Oracle Database. Any version of the database (XE,
      Standard, Enterprise, etc.) can be used. You can also install AsterionDB on a single, turn-key machine which includes the
      database.
    </Prose>
    <Prose>
      Our other primary dependency is OracleLinux v7.9. This is used for the compute instance that runs all of the AsterionDB
      framework components as well as a JavaScript web application served by Nginx.
    </Prose>
    <Prose>You should also be familiar with common, simple power-user tasks such as:</Prose>
    <Bullets items={[
      'Downloading a file to a known location',
      'Accessing a file using a file browser or the command line',
      'Changing file permissions and properties',
      'SSH',
      'Copying and pasting text',
      'Installing software applications',
      'Using Windows Powershell if necessary',
    ]} />
    <Prose>
      Finally, you should have some appropriate evaluation content to upload into AsterionDB such as a few photographs and PDF
      documents. Nothing too big or extensive &mdash; just enough to get yourself going.
    </Prose>

    <SectionHeading id="overview" sub>Overview</SectionHeading>
    <Prose>The general outline of steps we will be taking are:</Prose>
    <Bullets items={[
      'Obtain the SYSDBA username and password, the DBA username and password and the database connection strings (CDB & PDB) for an instance of the Oracle database',
      'Create a compute instance based on OracleLinux 7.9',
      'Connect to the compute instance',
      'Setup the compute instance to install AsterionDB',
      'Download and install AsterionDB on the compute instance',
      'Update the configuration settings',
      'Apply the configuration settings',
      'Access your production system',
    ]} />

    <SectionHeading id="installation-process">The Installation Process</SectionHeading>
    <Prose>Here are the steps we will take to install AsterionDB.</Prose>

    <SectionHeading id="gather-db-info" sub>Gather Required Database Information</SectionHeading>
    <Prose>As previously mentioned, AsterionDB&rsquo;s primary requirement is an Oracle Database. We will need the following information:</Prose>
    <Bullets items={[
      'SYSDBA username and password. This is needed in order to setup a target PDB with necessary privileges and logic that enable advanced security capabilities.',
      'DBA username and password for the target PDB. AsterionDB\u2019s installation is driven using the DBA account.',
      'Database connection string or a tnsnames.ora entry value that points to the container database (CDB)',
      'Database connection string or a tnsnames.ora entry value that points to the target PDB',
    ]} />

    <SectionHeading id="create-instance" sub>Create the AsterionDB Compute Instance</SectionHeading>
    <Prose>
      An installable image for the compute instance is located in the Oracle Cloud Marketplace. Navigate to Cloud Marketplace
      &rarr; All Applications and select AsterionDB in the publisher drop-down.
    </Prose>
    <Prose>
      Click on the entry for the AsterionDB Zero Trust Platform and then click the Launch Instance button to start the creation
      process of a compute instance from the marketplace image.
    </Prose>
    <Prose>
      Select your desired shape by pressing the Change Shape button. If you intend to use a free-tier compute instance, you will
      have to select the appropriate availability domain when selecting the shape; free-tier compute instances are not available
      in all availability domains. Furthermore, the free-tier shape is only available in the Specialty and Previous Generation
      shape series.
    </Prose>
    <Prose>As mentioned, the Cloud Shell has printed out your public key. Paste the Cloud Shell&rsquo;s public key in the section Add SSH Keys.</Prose>
    <Callout variant="tip">
      Add another key and paste the public RSA key from your local computer, if you have one. You will then be able to connect to
      the compute instance from your local computer.
    </Callout>

    <SectionHeading id="establish-connection" sub>Establish Connection Between Compute Node and Database</SectionHeading>
    <Prose>
      Our setup process installs Oracle&rsquo;s instant-client software. If you want to use a tnsnames.ora file entry, you will
      need to create a tnsnames.ora file in:
    </Prose>
    <CodeBlock>{`cd /usr/lib/oracle/21/client64/lib/network`}</CodeBlock>
    <Prose>Create entries for your CDB and PDB and use sqlplus to verify that you can connect to both.</Prose>
    <Prose>
      Alternatively, you can use standard Oracle connect-string syntax (i.e. host:port/service &mdash;
      your.host.computer:1521/asteriondb-instance).
    </Prose>

    <SectionHeading id="env-vars" sub>Set the TWO_TASK and ORACLE_SID Environment Variables</SectionHeading>
    <Prose>
      You will want to edit <strong>/home/asterion/.bash_profile</strong> to set values for the TWO_TASK and ORACLE_SID
      environment variables. The installation scripts rely upon these settings:
    </Prose>
    <CodeBlock>{`export TWO_TASK=your_pdb\nexport ORACLE_SID=your_cdb`}</CodeBlock>
    <Prose>
      You will have to exit out and reconnect as asterion again, or use the &lsquo;source&rsquo; command, to pick up the new
      environment variable settings.
    </Prose>

    <SectionHeading id="pdb-config" sub>Run the PDB Configuration Script</SectionHeading>
    <Prose>
      As mentioned earlier, you will need to configure the PDB prior to installing AsterionDB. This only needs to be done once.
      For this step you will need the SYSDBA username and password in order to access the CDB as a SYSDBA. Run this script:
    </Prose>
    <CodeBlock>{`cd /home/asterion/asterion/oracle/admin\n./configurePDB.sh`}</CodeBlock>
    <Prose>
      This script will connect to the database as a SYSDBA, display the available PDBs and ask you which PDB will be configured.
      Enter the name of the target PDB and press Enter.
    </Prose>

    <SectionHeading id="update-settings" sub>Update the Installation Settings</SectionHeading>
    <Prose>We use a script to store your settings in order to efficiently drive the installation process. Execute this script to create the installation settings file:</Prose>
    <CodeBlock>{`./updateConfig.sh`}</CodeBlock>
    <Prose>This script will prompt you for the following values:</Prose>
    <Bullets items={[
      <span><strong>Specify the database type:</strong> PDB</span>,
      <span><strong>Enter in Database connection string or alias</strong> &mdash; press Enter to accept the default, which is taken from the TWO_TASK environment variable</span>,
      <span><strong>Database Admin User</strong> &mdash; press Enter to accept the default (SYSTEM), or enter another value</span>,
      <span><strong>Database Admin Password</strong></span>,
      <span><strong>Enter the External facing Hostname:Port</strong> &mdash; default is localhost:8080. Depending on your environment you may specify a fully qualified hostname, an IP address and possibly port 8080.</span>,
      <span><strong>Do you want to enable SSL (y/n)?</strong> &mdash; most likely, unless you have taken other steps, you will answer N to this prompt</span>,
      <span><strong>AsterionDB Administrator Username</strong> &mdash; default asteriondb_admin, or specify a custom value</span>,
      <span><strong>Enter the AsterionDB Administrator Password</strong></span>,
    ]} />
    <Prose>You can rerun the update script if you feel that you have entered a value (i.e. your password) incorrectly.</Prose>
    <Callout variant="warning">
      It is important to remember that the <strong>/home/asterion/asterion/oracle/admin/installSettings.sh</strong> file contains
      sensitive information &mdash; your DBA username and password as well as your AsterionDB administrator username and password.
      This file will be deleted by the installation script after AsterionDB has been installed.
    </Callout>

    <SectionHeading id="apply-config" sub>Apply the Configuration and Install AsterionDB</SectionHeading>
    <Prose>
      The final step will install the database schema objects and start the AsterionDB services (i.e. DbTwig, DbObscura &amp;
      DbStreamer). To complete the installation use the following command:
    </Prose>
    <CodeBlock>{`./applyConfig.sh`}</CodeBlock>
    <Prose>
      The installation process does not take long. Upon successfully installing AsterionDB, the script will delete the
      installSettings.sh file. The script will also ask you if you want to run the post-install cleanup script which will remove
      installation artifacts that are no longer needed.
    </Prose>

    <SectionHeading id="troubleshooting" sub>What To Do If Something Goes Wrong</SectionHeading>
    <Prose>
      This installation process is fairly straightforward and there should not be too many ways in which things can fail. Most
      failures can be attributed to an improper network setup (regional subnets only), copy/paste errors, invalid passwords and
      so forth.
    </Prose>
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

    <SectionHeading id="production-access" sub>Accessing Your Production AsterionDB Installation</SectionHeading>
    <Prose>
      You can now use a browser to connect to your compute node to access the AsterionDB Web Application. You will be presented
      with a login screen. Login using your application-level user name (i.e. asteriondb_admin) and your password.
    </Prose>

    <SectionHeading id="conclusion">Conclusion</SectionHeading>
    <Prose className="mb-0">
      Thank you for taking the time to work through this installation guide. For additional information and documentation, please
      refer to our{' '}
      <a href="https://cloud-eval.asteriondb.com/objectVault/usersGuide" target="_blank" rel="noopener noreferrer" className="text-blue-700 hover:text-blue-900 underline">
        AsterionDB User&rsquo;s Guide
      </a>{' '}
      (opens in a new window).
    </Prose>
  </SupportPage>
);

export default VmDatabaseInstallPage;
