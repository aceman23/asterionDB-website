import React from 'react';
import { HardDrive } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SupportPage, SectionHeading, Prose, Bullets, CodeBlock, Callout, Figure, IMG_BASE, TocItem } from './supportUi';

const IMG = `${IMG_BASE}/stand-alone-install`;

const sections: TocItem[] = [
  { id: 'introduction', title: 'Introduction' },
  { id: 'objective', title: 'Objective' },
  { id: 'prerequisites', title: 'Prerequisites' },
  { id: 'provisioning', title: 'Provisioning' },
  { id: 'installation-process', title: 'The Installation Process' },
  { id: 'create-compute-node', title: 'Create a Compute Node' },
  { id: 'remove-instant-client', title: 'Remove Instant-Client Software' },
  { id: 'install-database', title: 'Install and Configure the Oracle Database' },
  { id: 'install-asteriondb', title: 'Install AsterionDB Into the Database' },
  { id: 'pdb-config', title: 'Run the PDB Configuration Script' },
  { id: 'update-settings', title: 'Update the Installation Settings' },
  { id: 'apply-config', title: 'Apply the Configuration' },
  { id: 'troubleshooting', title: 'What To Do If Something Goes Wrong' },
  { id: 'production-access', title: 'Accessing Your Production Installation' },
  { id: 'conclusion', title: 'Conclusion' },
];

const StandAloneInstallPage: React.FC = () => (
  <SupportPage
    breadcrumbTitle="Stand-Alone Install"
    badge={{ icon: <HardDrive className="w-4 h-4" />, label: 'Installation Guide' }}
    eyebrow="The AsterionDB Converged Computing Platform"
    title="Stand-Alone Installation Guide"
    intro="Install AsterionDB on a single computer where all of the components are co-located. This guide is designed to be familiar to experienced Oracle database users and system administrators."
    sections={sections}
    ctaSubject="Stand-Alone Install Help - AsterionDB"
  >
    <SectionHeading id="introduction">Introduction</SectionHeading>
    <Prose>
      The purpose of this guide is to show you how to install AsterionDB upon a single computer where all of the components are
      co-located. Our installation process is designed to be familiar to experienced Oracle database users and system
      administrators. Please reach out to us if you need additional assistance.
    </Prose>
    <Prose>
      If you are just getting started, you may want to check out the{' '}
      <Link to="/support/getting-started" className="text-blue-700 hover:text-blue-900 underline">Getting Started Guide</Link>{' '}
      first, which details how to install AsterionDB in Oracle Cloud Infrastructure using the Autonomous Database. It provides a
      bit more detail and context.
    </Prose>

    <SectionHeading id="objective" sub>Objective</SectionHeading>
    <Prose>
      This guide will walk you through the process of installing AsterionDB upon a single computer. The documentation does not
      include instructions on creating a load balancer nor does it detail the process of properly exposing AsterionDB on the
      internet with an SSL certificate.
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
      Our other primary dependency is OracleLinux v8.9. This is used for the compute instance that runs all of the AsterionDB
      framework components as well as a JavaScript web application served by Nginx.
    </Prose>
    <Prose>
      You should also be familiar with common power-user tasks (downloading files, using a file browser or the command line,
      changing file permissions, SSH, copy and paste, and installing software). Finally, you should have some appropriate
      evaluation content to upload into AsterionDB such as a few photographs and PDF documents &mdash; just enough to get yourself
      going.
    </Prose>

    <SectionHeading id="provisioning" sub>Provisioning</SectionHeading>
    <Prose>
      How you provision the computer will be guided by your specific requirements, primarily centered on how the database needs to
      be configured. The basic requirements for the AsterionDB framework (everything except the database) are not extensive. You
      will want at least one CPU and 8GB of RAM.
    </Prose>

    <SectionHeading id="installation-process">The Installation Process</SectionHeading>
    <Prose>The installation process will follow this outline.</Prose>

    <SectionHeading id="create-compute-node" sub>Create a Compute Node from the AsterionDB Marketplace Image</SectionHeading>
    <Prose>
      Using the AsterionDB Marketplace Image as your starting point ensures that you have all of the software necessary to run
      AsterionDB already installed. There are only a few steps to take in order to use this image as a standalone machine.
    </Prose>

    <SectionHeading id="remove-instant-client" sub>Remove Oracle&rsquo;s Instant-Client Software</SectionHeading>
    <CodeBlock>{`sudo dnf remove -y oracle-instantclient-sqlplus.x86_64 oracle-instantclient-basic.x86_64 oracle-instantclient-tools.x86_64`}</CodeBlock>

    <SectionHeading id="install-database" sub>Install and Configure the Oracle Database</SectionHeading>
    <Prose>
      Install the database edition of your choice upon the compute node. Instructions for doing this are beyond the scope of this
      document.
    </Prose>

    <SectionHeading id="install-asteriondb" sub>Install AsterionDB Into the Database</SectionHeading>
    <CodeBlock>{`sudo bash\nsu -l asterion`}</CodeBlock>
    <Prose>
      The standard installation of AsterionDB is designed to utilize Oracle&rsquo;s Instant-Client software. With a standalone
      installation, we will be switching over to using the network software that comes with the database.
    </Prose>
    <CodeBlock>{`export ORACLE_SID=XE\nexport ORAENV_ASK=NO\n. /opt/oracle/product/21c/dbhomeXE/bin/oraenv\nexport TWO_TASK=XEPDB1`}</CodeBlock>
    <Prose>Next, you will need to pick up the new settings in .bash_profile. Do so with this command:</Prose>
    <CodeBlock>{`source .bash_profile`}</CodeBlock>

    <SectionHeading id="pdb-config" sub>Run the PDB Configuration Script</SectionHeading>
    <Prose>
      As mentioned earlier, you will need to configure the PDB prior to installing AsterionDB. This only needs to be done once. For
      this step you will need the SYSDBA username and password in order to access the CDB as a SYSDBA. Run this script:
    </Prose>
    <CodeBlock>{`cd /home/asterion/asterion/oracle/admin\n./configurePDB.sh`}</CodeBlock>
    <Prose>
      This script will connect to the database as a SYSDBA, display the available PDBs and ask you which PDB will be configured.
      Enter the name of the target PDB and press Enter.
    </Prose>

    <SectionHeading id="update-settings" sub>Update the Installation Settings</SectionHeading>
    <Prose>We use a script to store your settings in order to efficiently drive the installation process. Execute this script to create the installation settings file:</Prose>
    <CodeBlock>{`./updateConfig.sh`}</CodeBlock>

    <SectionHeading id="apply-config" sub>Apply the Configuration and Install AsterionDB</SectionHeading>
    <CodeBlock>{`./applyConfig.sh`}</CodeBlock>
    <Prose>
      The installation process does not take long. Upon successfully installing AsterionDB, the script will delete the
      installSettings.sh file. The script will also ask you if you want to run the post-install cleanup script which will remove
      installation artifacts that are no longer needed.
    </Prose>

    <SectionHeading id="troubleshooting" sub>What To Do If Something Goes Wrong</SectionHeading>
    <Prose>
      This installation process is fairly straightforward and there should not be too many ways in which things can fail. Most
      failures can be attributed to an improper network setup (regional subnets only), copy/paste errors, invalid passwords and so
      forth.
    </Prose>
    <Callout variant="note">
      <p className="mb-2">If necessary, you can delete the appropriate component (e.g. load balancer, compute node) and start over.</p>
      <p>If an error occurs in the apply step, you may have to delete the schema users.</p>
    </Callout>

    <SectionHeading id="production-access" sub>Accessing Your Production AsterionDB Installation</SectionHeading>
    <Prose>
      You can now use a browser to connect to your compute node to access the AsterionDB Web Application. You will be presented
      with a login screen:
    </Prose>
    <Figure src={`${IMG}/loginScreen-1024x742.png`} alt="The AsterionDB Web Application login screen" />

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

export default StandAloneInstallPage;
