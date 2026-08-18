import React from 'react';
import { GitBranch } from 'lucide-react';
import { SupportPage, SectionHeading, Prose, Bullets, CodeBlock, Callout, Figure, IMG_BASE, TocItem } from './supportUi';

const IMG = `${IMG_BASE}/dbtwig-readme`;

const sections: TocItem[] = [
  { id: 'introduction', title: 'Introduction' },
  { id: 'dbtwig-and-asteriondb', title: 'DbTwig and AsterionDB' },
  { id: 'is-it-worth-it', title: 'Is This All Worth It?' },
  { id: 'framework-components', title: "AsterionDB's Framework Components" },
  { id: 'converged-middle-tier', title: 'A Converged Middle-Tier Architecture' },
  { id: 'user-provisioning', title: 'User & Schema Provisioning' },
  { id: 'non-dev-users', title: 'Creating Users For A Non-Development System' },
  { id: 'dev-users', title: 'User Creation For a Development System' },
  { id: 'restrict-connect', title: 'Best Practice - Restrict Connect Privilege' },
  { id: 'json-parameters', title: 'Use JSON for Parameters and Returned Data' },
  { id: 'restapi', title: 'Your Data-Layer Micro-Service RESTAPI' },
  { id: 'functional-components', title: "DbTwig's Functional Components" },
];

const DbTwigReadmePage: React.FC = () => (
  <SupportPage
    breadcrumbTitle="DbTwig README"
    badge={{ icon: <GitBranch className="w-4 h-4" />, label: 'Open Source' }}
    eyebrow="The AsterionDB Converged Computing Platform"
    title={<>DbTwig &mdash; Middle-Tier Adapter</>}
    intro="DbTwig is the open-source framework we use to build micro-services at the data-layer. Micro-services at the data-layer give you the best of both worlds: distributed development and a monolithic deployment mechanism."
    sections={sections}
    ctaSubject="DbTwig Help - AsterionDB"
  >
    <SectionHeading id="introduction">Introduction</SectionHeading>
    <Callout variant="tip">
      <strong>TL;DR:</strong> AsterionDB&rsquo;s open-source project, DbTwig, is the framework we utilize to build micro-services at
      the data-layer! Micro-services at the data-layer give you the best of both worlds, distributed development and a monolithic
      deployment mechanism.
    </Callout>
    <Prose>
      DbTwig is a middle-tier framework that facilitates the development and deployment of micro-services at the data layer. DbTwig
      grew out of the development we undertook in building the AsterionDB Converged Computing Platform (AsterionDB). AsterionDB is a
      software development and integration platform that merges all data (structured &amp; unstructured) and business logic in an
      Oracle Database.
    </Prose>
    <Prose>
      The natural result of moving assets out of the middle-tier and into a database is an API based service that is implemented at
      the data-layer. Furthermore, with no local resources, middle-tier compute nodes become cookie cutter devices. They serve as an
      elastic security isolation layer and are only responsible for the protocol translation between HTTP and SQL.
    </Prose>
    <Prose>
      Your data-layer micro-service can be called by an external HTTP based RESTAPI client or internally by another data-layer
      micro-service. We used this concept to great effect when building AsterionDB. We have an ICAM module implemented as a
      data-layer micro-service that is part of DbTwig. AsterionDB calls this micro-service internally through the database to manage
      a user&rsquo;s session.
    </Prose>

    <SectionHeading id="dbtwig-and-asteriondb">DbTwig and AsterionDB</SectionHeading>
    <Prose>
      DbTwig emerged as a spin-off from the development we engaged in for our namesake product &mdash; AsterionDB. AsterionDB merges
      all data types (e.g. unstructured &amp; structured) and all business logic at the data-layer. DbTwig is the component that makes
      it easy to create micro-services at the data-layer where all of your business logic is in the database. AsterionDB itself is
      the technology that makes it seamless and easy to manage unstructured data in the database.
    </Prose>
    <Prose>
      It is important to know how DbTwig and AsterionDB interoperate together to provide a platform that you can use to integrate
      into existing or build new applications.
    </Prose>
    <Figure src={`${IMG}/interServiceArchitecture.webp`} alt="Inter-service architecture of DbTwig and AsterionDB" />

    <SectionHeading id="is-it-worth-it" sub>Is This All Worth It?</SectionHeading>
    <Prose>
      Let&rsquo;s be frank here &mdash; DbTwig and AsterionDB, for that matter, represent a paradigm shift. So, you may be wondering,
      is this all worth it? Well, to be honest, in absence of the gaps that AsterionDB fills in the data-layer micro-service
      architecture, probably not. The reasoning is simple: if you have all of your logic in the database, you are going to want all
      of your data there too. Similarly, if you have all of your data in the database, you are going to want all of your logic there
      too. As you can see, one goes hand-in-hand with the other. There&rsquo;s no point in doing this &lsquo;half-way&rsquo;.
    </Prose>
    <Prose>
      The innovation that we bring to the table is the technology that makes this easy to do! The bottom line up-front is that you
      have to be able to incorporate all business logic and work with any data type in the database. Here&rsquo;s how we do it.
    </Prose>

    <SectionHeading id="framework-components">AsterionDB&rsquo;s Framework Components</SectionHeading>
    <Prose>
      AsterionDB provides three fundamental components that make it easy to manage unstructured data and incorporate all business
      logic in the database.
    </Prose>

    <SectionHeading id="dbplugin" sub>DbPlugin Server &mdash; Extending Business Logic in the Database</SectionHeading>
    <Prose>
      The DbPlugin Server allows us to easily extend the logical capability of the database&rsquo;s native language &mdash; PL/SQL.
      This is actually a critical component when it comes to integrating all business logic and data-types in the database. With
      almost no exception, enterprise applications have to integrate to foreign logic. In the world of PL/SQL, foreign logic is
      anything that can not be coded directly in the database.
    </Prose>
    <Prose>
      The DbPlugin Server is a general-purpose platform that makes it easy to integrate these types of external services into your
      data-layer micro-service. Being able to integrate external logic that understands the unstructured data-types AsterionDB stores
      is a powerful capability. This allows you to seamlessly work with any data-type directly in the database.
    </Prose>

    <SectionHeading id="dbobscura" sub>DbObscura &mdash; A Posix Compliant File System Gateway</SectionHeading>
    <Prose>
      AsterionDB&rsquo;s file system gateway, DbObscura, allows you to easily integrate file-based programs into your micro-service.
      DbObscura provides a POSIX compliant interface that forwards all file-IO operations to AsterionDB. We do this by generating a
      random filename on-the-fly through our API for your programs to use.
    </Prose>
    <Prose>
      In essence, your program will make a call to the AsterionDB API to generate a filename each time an object is to be accessed
      within a workflow. The filenames can be regulated and expired along multiple dimensions such as specified date or number of
      operations (e.g. open/close).
    </Prose>

    <SectionHeading id="dbstreamer" sub>DbStreamer &mdash; An HTTP Compliant Streaming Server</SectionHeading>
    <Prose>
      DbStreamer is a purpose-built streaming server that transmits unstructured data using the HTTP protocol. DbStreamer is not a
      web-server. It is specifically built to satisfy the requirement to stream unstructured content directly from your database and
      AsterionDB. With DbStreamer you can use a static or dynamically generated URL to access content in the database.
    </Prose>

    <SectionHeading id="converged-middle-tier">DbTwig &mdash; A Converged Middle-Tier Architecture</SectionHeading>
    <Prose>
      DbTwig is a crucial technology component that enables the creation of a data-layer micro-service. Its primary role is to make
      it easy to incorporate all of your logic in the database. DbTwig has three primary components:
    </Prose>
    <Figure src={`${IMG}/microServiceArchitecture.webp`} alt="Micro-service architecture" />
    <Prose>
      By moving all logic to the database, DbTwig is able to present what we call a <strong>single-point API</strong> to its clients.
      Every other API design that you will encounter provides multiple entry points for a client to call. In contrast, AsterionDB
      presents only one!
    </Prose>
    <Prose>
      This architecture has a significant impact on security. What it effectively means is that we only have to expose a single
      function for the middle-tier to call. Here is the function&rsquo;s signature:
    </Prose>
    <CodeBlock>{`create or replace function call_restapi
(
  p_json_parameters clob
)
return clob...`}</CodeBlock>
    <Prose>Here is an example of how we call the entry-point to DbTwig:</Prose>
    <CodeBlock>{`declare
  json_data clob := null;
begin
  json_data := call_restapi(:jsonParameters);
  :jsonData := json_data;
end;`}</CodeBlock>
    <Prose>
      With our interface between the middle-tier and the database reduced to a single function call, we are now able to greatly
      restrict what the middle-tier connection can do. In fact, all it can do is call the <strong>call_restapi</strong> function. It
      can not see any tables, packages or any other schema element contained within DbTwig. Furthermore, it can not see any of the
      underlying schema elements that make up your micro-service! We have achieved a primary goal in security &mdash; we are hiding
      the implementation details!
    </Prose>

    <SectionHeading id="user-provisioning">User &amp; Schema Provisioning</SectionHeading>
    <Prose>
      AsterionDB utilizes a minimal user and schema provisioning strategy that greatly enhances security. We do this by tightly
      controlling the ability to connect to the database. This allows us to isolate a micro-service&rsquo;s data and logic from the
      middle-tier connection used to connect to the database.
    </Prose>
    <Prose>
      When AsterionDB is installed, we create users for DbTwig and the micro-services that make up AsterionDB. These users are not
      granted connect privileges. Without connect privileges, these users serve as organizational constructs that allow us to isolate
      our data and logic.
    </Prose>
    <Prose>
      We also create a &lsquo;<strong>runtime</strong>&rsquo; user that can connect to the database. The runtime user is what we use
      for the connection from the middle-tier. This runtime user is only granted permission to call our single-point API function.
      The runtime user can not directly select from tables, alter data or create any objects. All it can do is call the single-point
      API.
    </Prose>

    <SectionHeading id="non-dev-users" sub>Creating Users For A Non-Development System</SectionHeading>
    <Prose>
      The code snippet that follows demonstrates how we create our user and schema for DbTwig. This is essentially the same process
      you would follow when creating a user and schema for your micro-service. Notice how we are using the DBA account to create the
      DbTwig user and establish a default quota on a tablespace. We then alter the session&rsquo;s current schema, which allows us to
      create objects directly in DbTwig&rsquo;s schema.
    </Prose>
    <CodeBlock>{`connect &dba_user/"&dba_password"@"&database_name";
declare
  l_sql_text clob;
  l_default_tablespace database_properties.property_value%type;
begin
  select property_value
    into l_default_tablespace
    from database_properties
   where property_name = 'DEFAULT_PERMANENT_TABLESPACE';
  l_sql_text := 'create user &tutorials_user identified by "&tutorials_password"';
  execute immediate l_sql_text;
  l_sql_text := 'alter user &tutorials_user quota 50M on '||l_default_tablespace;
  execute immediate l_sql_text;
end;
/

grant execute on &vault_user..dgbunker_service to &tutorials_user;
create or replace synonym &tutorials_user..dgbunker_service for &vault_user..dgbunker_service;
grant read, references(object_id) on &vault_user..vault_objects to &tutorials_user;
grant execute on &dbtwig_user..db_twig to &tutorials_user;
create synonym &tutorials_user..db_twig for &dbtwig_user..db_twig;
alter session set current_schema = &tutorials_user;
create sequence id_seq minvalue 1 maxvalue 999999999999 cycle;`}</CodeBlock>

    <SectionHeading id="dev-users" sub>User Creation For a Micro-Service &mdash; Development System</SectionHeading>
    <Prose>
      Creating a user for a micro-service in a development instance follows the same pattern as when creating a user for a
      non-development system, with the addition of granting the &lsquo;connect&rsquo; and any other needed privileges to the user
      (e.g. create table). For example:
    </Prose>
    <CodeBlock>{`grant create session, create table, create procedure to &tutorials_user;`}</CodeBlock>

    <SectionHeading id="restrict-connect" sub>Best Practice &mdash; Restrict Connect Privilege</SectionHeading>
    <Callout variant="warning">
      This is very important!!! We can not emphasize this enough. Restricting connect privileges to your database is central to
      implementing the advanced DbTwig/AsterionDB security model.
    </Callout>
    <Prose>
      As you can see from the examples above, the ability to connect to the database and create a session is highly restricted. In a
      properly configured production system, your schema users can not connect to the database at all &mdash; they serve only as
      organizational containers for your data and logic.
    </Prose>

    <SectionHeading id="json-parameters">Use JSON for Parameters and Returned Data</SectionHeading>
    <Prose>
      By using JSON, we are able to rewrite our SELECT statements as functions that return a JSON string. In addition, we can use a
      JSON string for all of our input parameters. Now our function can accept a JSON string and return a JSON string as CLOB
      variables. It is important to note how we are extracting the JSON parameters into database typed variables when they are
      declared. Good programmers always verify incoming parameter types and value lengths as soon as possible.
    </Prose>
    <CodeBlock>{`function get_maintenance_manual_detail
(
  p_json_parameters json_object_t
)
return clob
as
  l_manual_id maintenance_manuals.manual_id%type := db_twig.get_number_parameter(p_json_parameters, 'manualId');
  l_clob clob;
begin
  select json_object(
    'manufacturer' is manufacturer,
    'inServiceFrom' is to_char(in_service_from, 'dd-MON-yyyy'),
    'maintenanceDivision' is maintenance_division,
    'revisionNumber' is revision_number,
    'maintenanceManualLink' is maintenance_manual_filename,
    'spreadsheetId' is spreadsheet_id,
    'assemblyPhotos' is get_major_assembly_photos(l_manual_id) format json
    returning clob)
  into l_clob
  from maintenance_manuals
  where manual_id = l_manual_id;
  return l_clob;
end get_maintenance_manual_detail;`}</CodeBlock>
    <Callout variant="tip">
      <strong>Pro Tip:</strong> You are not limited to creating JSON with a SELECT statement. The requirement is that your function
      returns a valid JSON string. How you go about constructing that JSON string is up to you!
    </Callout>
    <Prose>
      Similarly, our procedures accept a JSON string of parameters. Procedures do not return any values, they either succeed or fail.
      Upon failure you can interface with DbTwig&rsquo;s Error Logging micro-service or just allow normal exception processing to take
      place by calling <strong>raise_application_error</strong>. An example of a procedure follows:
    </Prose>
    <CodeBlock>{`procedure save_tech_note
(
  p_json_parameters json_object_t
)
is
  l_tech_note technician_notes.tech_note%type := db_twig.get_string_parameter(p_json_parameters, 'techNote');
  l_manual_id maintenance_manuals.manual_id%type := db_twig.get_number_parameter(p_json_parameters, 'manualId');
begin
  if l_tech_note is null then
    raise_application_error(-20000, 'Note can not be null');
  end if;
  insert into technician_notes
    (manual_id, tech_note)
  values
    (l_manual_id, l_tech_note);
end save_tech_note;`}</CodeBlock>

    <SectionHeading id="restapi">Your Data-Layer Micro-Service RESTAPI</SectionHeading>
    <Prose>
      With generic entry points for our logic, we can build an API for a data-layer micro-service that will be stored as a package in
      the database. The functions and procedures in this package will be called by the DbTwig middle-tier. Using the code examples
      above, we can put them into a package:
    </Prose>
    <CodeBlock>{`create or replace package restapi as
  function get_maintenance_manual_detail
  (
    p_json_parameters json_object_t
  )
  return clob;
  procedure save_tech_note
  (
    p_json_parameters json_object_t
  );
end restapi;`}</CodeBlock>
    <Prose>
      Here&rsquo;s where the flexibility of JSON comes into play. The specification says, &ldquo;give me a JSON string, I&rsquo;ll
      give you back a JSON string&rdquo;. That means DbTwig only has to figure out if it&rsquo;s calling a function or a procedure and
      then parse the SQL statement accordingly.
    </Prose>
    <Callout variant="note">
      It is important to remember that the API interface between your micro-service and the middle-tier (i.e. DbTwig) uses JSON strings
      for parameters and returned values.
    </Callout>

    <SectionHeading id="functional-components">DbTwig&rsquo;s Functional Components</SectionHeading>
    <Prose>
      Architecturally, DbTwig sits on top of your micro-service. Its job is to expose your micro-service to the outside world. DbTwig
      has three components:
    </Prose>
    <SectionHeading id="http-listener" sub>HTTP Listener</SectionHeading>
    <Prose>
      The HTTP Listener&rsquo;s job is to handle API requests. You can think of the HTTP listener as nothing more than a protocol
      transformation device converting incoming client requests to SQL. All it does is forward the client&rsquo;s request, with a few
      decorations added, to the database. The listener is a NodeJS based JavaScript application that you can modify to support
      external functionality such as interfacing to an OAUTH server, uploading files or providing middle-tier operational and support
      information.
    </Prose>
    <Prose className="mb-0">
      The listener configured as part of a default installation of AsterionDB is specific to OracleLinux v8.x, but you can run the
      basic components upon any NodeJS enabled architecture that can connect to an Oracle Database. The HTTP listener looks for an
      Authorization bearer token in the headers submitted by the client.
    </Prose>
  </SupportPage>
);

export default DbTwigReadmePage;
