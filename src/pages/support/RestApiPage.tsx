import React, { useMemo, useState } from 'react';
import { Terminal, Search } from 'lucide-react';
import { CodeBlock, SupportPage, SectionHeading, Prose, Callout } from './supportUi';
import { restApiEntries } from './restApiEntries';

const RestApiPage: React.FC = () => {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return restApiEntries;
    return restApiEntries.filter(
      (e) => e.ep.toLowerCase().includes(q) || e.pl.toLowerCase().includes(q) || e.desc.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <SupportPage
      breadcrumbTitle="RESTAPI Reference"
      badge={{ icon: <Terminal className="w-4 h-4" />, label: 'API Reference' }}
      eyebrow="The AsterionDB Converged Computing Platform"
      title="RESTAPI Package Reference"
      intro="The complete set of entry points exposed by the AsterionDB RESTAPI package. Each entry point accepts a JSON string of parameters and returns a JSON string, making it easy to call from any HTTP client."
      ctaSubject="RESTAPI Help - AsterionDB"
    >
      <SectionHeading id="overview">Overview</SectionHeading>
      <Prose>
        The <strong>restapi</strong> package is the database front-end for the AsterionDB Digital Bunker. It defines every entry
        point that a RESTAPI client can call through the DbTwig middle-tier. Every entry point takes a single JSON parameter object
        and returns its result as a JSON string, so you can work with the entire API using nothing more than standard HTTP requests
        and JSON.
      </Prose>
      <Callout variant="note">
        Each entry point below lists its public API name (the value you send to DbTwig) alongside the underlying database function or
        procedure.
      </Callout>
      <SectionHeading id='dbtwig-api'>DbTwig API</SectionHeading>
      <CodeBlock>
{`
create or replace package db_twig as

  SERVICE_NAME                        constant varchar2(6) := 'dbTwig';

  SECONDS_PER_DAY                     constant pls_integer := 86400;
  MILLISECONDS                        constant pls_integer := 1000;

-- Error codes -20000 through -20099 are reserved for use by DbTwig

  GENERIC_ERROR                       constant pls_integer := -20000;

  DBTWIG_FATAL_ERROR_CEILING          constant pls_integer := -20001;

  INVALID_SESSION_STATUS              constant pls_integer := -20001;                       -- This value is tied to the DbTwig middle-tier component
  INVALID_SESSION_STATUS_EMSG         constant varchar2(44) := 'An unexpected session status was encountered';

  SESSION_TIMEOUT                     constant pls_integer := -20002;                       -- This value is tied to the DbTwig middle-tier component
  SESSION_TIMEOUT_EMSG                constant varchar2(26) := 'This session has timed out';

  ACTIVE_USER_SESSION                 constant pls_integer := -20003;
  ACTIVE_USER_SESSION_EMSG            constant varchar2(40) := 'There is an active session for this user';

  INVALID_SESSION_ID                  constant pls_integer := -20004;
  INVALID_SESSION_ID_EMSG             constant varchar2(25) := 'The session ID is invalid';

  NOT_A_SITE_ADMIN                    constant pls_integer := -20005;
  NOT_A_SITE_ADMIN_EMSG               constant varchar2(48) := 'Privileged call made by a non site-administrator';

  SESSION_IP_MISMATCH                 constant pls_integer := -20006;
  SESSION_IP_MISMATCH_EMSG            constant varchar2(33) := 'Session IP addresses do not match';

  SESSION_USER_AGENT_MISMATCH         constant pls_integer := -20007;
  SESSION_USER_AGENT_MISMATCH_EMSG    constant varchar2(32) := 'Session user-agents do not match';

  DBTWIG_FATAL_ERROR_FLOOR            constant pls_integer := -20007;

  FEATURE_DISABLED                    constant pls_integer := -20084;
  FEATURE_DISABLED_EMSG               constant varchar2(29) := 'Requested feature is disabled';

  ACTION_DISALLOWED                   constant pls_integer := -20085;
  ACTION_DISALLOWED_EMSG              constant varchar2(35) := 'The requested action is not allowed';

  INVALID_CONFIRMATION_DATA           constant pls_integer := -20086;     -- Tied to JavaScript application.  Do not change value.
  INVALID_CONFIRMATION_DATA_EMSG      constant varchar2(34) := 'The confirmation data is not valid';

  EMAIL_ADDRESS_EXISTS                constant pls_integer := -20087;     -- Tied to JavaScript application.  Do not change value.
  EMAIL_ADDRESS_EXISTS_EMSG           constant varchar2(45) := 'The email address has already been registered';

  USERNAME_TAKEN                      constant pls_integer := -20088;     -- Tied to JavaScript application.  Do not change value.
  USERNAME_TAKEN_EMSG                 constant varchar2(36) := 'This username has already been taken';

  INVALID_EMAIL_ADDRESS               constant pls_integer := -200089;
  INVALID_EMAIL_ADDRESS_EMSG          constant varchar2(39) := 'The email address is invalid or unknown';

  NEW_OLD_PASSWORDS_MATCH             constant pls_integer := -200090;
  NEW_OLD_PASSWORDS_MATCH_EMSG        constant varchar2(35) := 'The new and the old passwords match';

  CHANGE_PASSWORD_FAILED              constant pls_integer := -200091;
  CHANGE_PASSWORD_FAILED_EMSG         constant varchar2(44) := 'You did not enter your password in correctly';

  UNABLE_TO_TERMINATE                 constant pls_integer := -20092;
  UNABLE_TO_TERMINATE_EMSG            constant varchar2(29) := 'Unable to terminate a session';

  UNBLOCK_SESSION_FAILED              constant pls_integer := -20093;
  UNBLOCK_SESSION_FAILED_EMSG         constant varchar2(30) := 'Unblocking of a session failed';

  USER_OR_PASSWORD                    constant pls_integer := -20094;
  USER_OR_PASSWORD_EMSG               constant varchar2(35) := 'The username or password is invalid';

  ACCOUNT_STATUS                      constant pls_integer := -20095;
  ACCOUNT_STATUS_EMSG                 constant varchar2(25) := 'Invalid account status - ';

  PASSWORD_REQUIRED                   constant pls_integer := -20096;
  PASSWORD_REQUIRED_EMSG              constant varchar2(28) := 'A password value is required';

  OWNER_ALREADY_EXISTS                constant pls_integer := -20097;
  OWNER_ALREADY_EXISTS_EMSG           constant varchar2(58) := 'The owner of this installation has already been registered';

  INVALID_INVITATION_TOKEN            constant pls_integer := -20098;
  INVALID_INVITATION_TOKEN_EMSG       constant varchar2(55) := 'The invitation link is either invalid or it has expired';

  INVALID_PARAMETERS                  constant pls_integer := -20099;
  INVALID_PARAMETERS_EMSG             constant varchar2(19) := 'Invalid parameters.';

  function ai_enabled_database return boolean;

  function call_restapi
  (
    p_json_parameters                 clob
  )
  return clob;

  procedure create_dbtwig_service
  (
    p_service_owner                   db_twig_services.service_owner%type,
    p_service_name                    db_twig_services.service_name%type,
    p_session_validation_procedure    db_twig_services.session_validation_procedure%type
  );

  function database_edition return varchar2;

  function database_version
  (
    p_full_version_value              boolean default false
  )
  return varchar2;

  procedure db_twig_error
  (
    p_error_code                      db_twig_errors.error_code%type,
    p_json_parameters                 db_twig_errors.json_parameters%type default null,
    p_error_message                   db_twig_errors.error_message%type default null
  );

  function empty_json_array
  (
    p_key                             varchar2
  )
  return clob;

  function epoch_timestamp_to_timestamp
  (
    p_epoch_timestamp                 integer
  )
  return timestamp;

  function get_array
  (
    p_json_parameters                 json_object_t,
    p_key                             varchar2
  )
  return json_array_t;

-- These get_xxx functions exist as an easy way to get parameters from the supplied object.
-- The first version of a get_xxx function is used when you are getting a required parameter.
-- The overloaded version is used when getting an optional parameter. The p_default_value
-- parameter is used if the requested parameter is not found. Note, null, and empty JSON
-- objects are valid default values.

  function get_array
  (
    p_json_parameters                 json_object_t,
    p_key                             varchar2,
    p_default_value                   json_array_t
  )
  return json_array_t;

  function get_boolean
  (
    p_json_parameters                 json_object_t,
    p_key                             varchar2
  )
  return boolean;

  function get_boolean
  (
    p_json_parameters                 json_object_t,
    p_key                             varchar2,
    p_default_value                   boolean
  )
  return boolean;

  function get_clob
  (
    p_json_parameters                 json_object_t,
    p_key                             varchar2
  )
  return clob;

  function get_clob
  (
    p_json_parameters                 json_object_t,
    p_key                             varchar2,
    p_default_value                   clob
  )
  return clob;

  function get_dbtwig_errors return clob;

  function get_dbtwig_profile return json_object_t;

  function get_number
  (
    p_json_parameters                 json_object_t,
    p_key                             varchar2
  )
  return number;

  function get_number
  (
    p_json_parameters                 json_object_t,
    p_key                             varchar2,
    p_default_value                   number
  )
  return number;

  function get_object
  (
    p_json_parameters                 json_object_t,
    p_key                             varchar2
  )
  return json_object_t;

  function get_object
  (
    p_json_parameters                 json_object_t,
    p_key                             varchar2,
    p_default_value                   json_object_t
  )
  return json_object_t;

  function get_service_data
  (
    p_service_name                    db_twig_services.service_name%type
  )
  return clob;

  function get_service_id
  (
    p_service_name                    db_twig_services.service_name%type
  )
  return db_twig_services.service_id%type;

  function get_string
  (
    p_json_parameters                 json_object_t,
    p_key                             varchar2
  )
  return varchar2;

  function get_string
  (
    p_json_parameters                 json_object_t,
    p_key                             varchar2,
    p_default_value                   varchar2
  )
  return varchar2;

  procedure set_log_all_requests
  (
    p_service_name                    db_twig_services.service_name%type,
    p_log_all_requests                db_twig_services.log_all_requests%type
  );

  procedure set_ssl_enabled
  (
    p_ssl_enabled                     db_twig_profile.ssl_enabled%type
  );

  function to_unix_timestamp
  (
    p_date_value                      date
  )
  return number;

  function to_unix_timestamp
  (
    p_timestamp_value                 timestamp
  )
  return varchar2;

  procedure to_timeval
  (
    p_timestamp_value                 timestamp,
    p_tv_sec                          out number,
    p_tv_usec                         out number
  );

  function unix_timestamp_to_date
  (
    p_unix_timestamp                  number
  )
  return date;

  function unix_timestamp_to_timestamp
  (
    p_unix_timestamp                  float
  )
  return timestamp;

end db_twig;
`}        
      </CodeBlock>
      <SectionHeading id='AsterionDb-API'>AsterionDB API</SectionHeading>
      <CodeBlock>
{`
create or replace package restapi as

/*

Copyright 2014 - 2026 by AsterionDB Inc, All rights reserved.

Database front-end package for the Digital Bunker.

*/

/*
  function assign_keyword

  API Entry Point: assignKeyword

  The assign_keyword procedure will assign a keyword/value pair to a set of objects.  The keyword is specified
  by providing either a keywordId value or a keyword and keyword group pair.  Specifying the keyword/keyword-group
  pair is useful when one does not want to fetch the actual keywordId value.

  Note: an assignment can be rejected due to object-type restrictions (i.e. a keyword-group that is restricted to certain object-types).

  Embedded parameter values:

    keywordId                 The keyword_id value for the keyword to be associated with the object(s)

    keyword                   The keyword
    keywordGroup              The keyword group

    keywordValue              The corresponding keyword value
    objectIds                 An array of object_id values indicating the objects to be associated with the keyword/value pair

  Embedded values in the returned JSON string value:

    rejectedAssignment        A boolean value indicating whether one or more keyword assignment was rejected due to object-type
                              restrictions.

*/

  function assign_keyword
  (
    p_json_parameters                 json_object_t
  )
  return clob;

/*

  function check_shared_user_equivalence

  API Entry Point: checkSharedUserEquivalence

  The check_shared_user_equivalence function call allows a restAPI client to determine if the set of objects have been shared with
  the same group of users.

  Embedded parameter values:

    objectIds                 An array of object_id values that identify the set of objects to be check for shared user equivalence

  Embedded values in the returned JSON string value:

    sharedUserEquivalence     'true' or 'false'

*/

  function check_shared_user_equivalence
  (
    p_json_parameters                 json_object_t
  )
  return clob;

/*

  function create_an_object

  API Entry Point: createAnObject

  The create_an_object function allows a client to create an object in AsterionDB.  This sets up an filename
  so that you can write data to it.  The create_an_object function will return a output file name and an object ID.

  You must commit the transaction that calls createAnObject to ensure that the filename exists before you call any other
  process or program that will use the filename.


  Embedded parameter values:

    source                    The original source path for the file.  This value is required and at a minimum must be a valid
                              filename with an extension - path information is optional.

    programName               If specified, the name of the program that will be used to write the object to AsterionDB.

    versionedObject           The create_an_object function will, by default, create an object that is unversioned.  To create a
                              versioned object, set the versionedObject parameter to OPTION_ENABLED.

    gatewayName               The DbObscura gateway that will be used to convey the file data into AsterionDB. This value is
                              required. A properly formatted filename (e.g. windows vs. linux) will be returned.

    accessMode                This value must be specified.  Use the constant values WRITE_ACCESS or READ_WRITE_ACCESS.

    linuxFileMode             This optional decimal value specifies the mode bit settings for user-exec, group and other for the
                              generated filename component.

    linuxSubdirMode           This optional decimal value specifies the mode bit settings for user-exec, group and other for the
                              generated sub-directory component.

    fileUserGroup             This optional value allows you to set the user:group ownership values for the generated filename
                              component. If this value is not specified, the user and group ownership values are determined by the
                              uid:gid settings of the process that is running the DbObscura gateway.

    subdirUserGroup           This optional value allows you to set the user:group ownership values for the generated sub-directory
                              component. If this value is not specified, the user and group ownership values are determined by the
                              uid:gid settings of the process that is running the DbObscura gateway.

    disableStreamWrite        It may be necessary to disable the stream write feature when the accessing program hops around in the
                              object when writing (e.g. VirtualBox). Oracle doesn't like this (i.e. there's a bug).

    validUntil                This value, allows you to set the date at which the filename returned by this function
                              will expire.  This value is specified using the constants VALID_FOR_A_MINUTE, VALID_FOR_AN_HOUR,
                              VALID_FOR_A_DAY, NO_EXPIRATION or as a unix timestamp value. Default value is VALID_FOR_A_MINUTE.

    accessLimit               The create_an_object function will, by default, return a filename that will allow the object to be
                              opened once.  To increase the number of times the filename can be used to open the 'file', set the
                              accessLimit value accordingly.  Use UNLIMITED to disable the
                              access limit.

    enforcePidSecurity        Set this parameter to OPTION_ENABLED to enable process-ID checking. See comments for the clientProcessId
                              parameter for more information.

    clientProcessId           If enforcePidSecurity is enabled, the process id of the program accessing the generated
                              filename must match the value of processId, or be a descendant (child) of the specified process.

    sessionMustBeActive       If sessionMustBeActive is enabled, the session that called this function must still be active when the
                              content is accessed.

    enforceIpSecurity         Set this parameter to OPTION_ENABLED to enable IP address checking. See comments for the clientIpAddress
                              parameter for more information.

    clientIpAddress           If enforceIpSecurity is enabled, the IP address of the DbObscurage gateway that processes the generated
                              filename must match the value specified by this parameter.

  Embedded values in the returned JSON string value:

    filename                  The filename to be used to access the object.

    objectId                  The object_id of the newly created object.

*/

  function create_an_object
  (
    p_json_parameters                 json_object_t
  )
  return clob;

/*

  function create_api_client_token

  API Entry Point: createApiClientToken

  The create_api_client_token function will create a token that a client application can use to access the Object Vault RESTAPI.
  The client token is to be used by PL/SQL based logic that will be accessing a user account within an instance of AsterionDB
  that has been installed upon a common database.

  Refer to the DbTwig React Example Application for an example of using an API client token.

  Client tokens do not expire but can be replaced by calling create_api_client_token.

  Embedded parameter values:

    There are no required parameters. The create_api_client_token function determines the caller's session-id from the embedded
    parameters that are required by the DbTwig middle-tier handler.

  Embedded values in the returned JSON string value:

    apiClientToken            The user's API client token value.

*/

  function create_api_client_token
  (
    p_json_parameters                 json_object_t
  )
  return clob;

/*

  procedure create_group_and_keyword_and_set_value

  API Entry Point: createGroupAndKeywordAndSetValue

  The create_group_and_keyword_and_set_value allows a client application to create a keyword group, a keyword and set the keyword's
  value using a single API call.

  Embedded parameter values:

    objectId                  The objectId parameter value allows you to specify the object_id when uploading a new version of an
                              object.

    keywordGroup              The keyword group to be created.

    keywordValueType          The type of value the keyword accepts.  Use the following constants to set the keyword value type:

                                KVT_CHARACTER
                                KVT_DATE
                                KVT_TIMESTAMP
                                KVT_FLOAT
                                KVT_INTEGER
                                KVT_JSON
                                KVT_TIME
                                KVT_TRUE_FALSE
                                KVT_YES_NO

    keyword                     The keyword to be created within the keywordGroup.

    keywordValue                The keyword value.

    objectTypeId                The objectTypeId if the created keywordGroup is to be restricted to a specific objectType.

*/

  procedure create_group_and_keyword_and_set_value
  (
    p_json_parameters                 json_object_t
  );

/*

  function create_keyword

  API Entry Point: createKeyword

  The create_keyword procedure creates a new keyword and associates it with a keyword group.

  Embedded parameter values:

    keyword                   The keyword to be created.

    keywordValueType          The type of value the keyword accepts.  Use the following constants to set the keyword value type:

                                KVT_CHARACTER
                                KVT_DATE
                                KVT_TIMESTAMP
                                KVT_FLOAT
                                KVT_INTEGER
                                KVT_JSON
                                KVT_TIME
                                KVT_TRUE_FALSE
                                KVT_YES_NO

    keywordGroupId            The keyword_group_id of the keyword group that this keyword will be created in.

    ignoreDuplicates          If set to OPTION_ENABLED duplicate entries will be ignored.

    userInputHandling         The userInputHandling value governs how the client interface is to handle user input for this keyword
                              value.  If specified, possible values are:

                                UIH_NO_SUGGESTIONS
                                UIH_STATIC_LIST
                                UIH_DYNAMIC_LIST (default)

  Embedded values in the returned JSON string value:

    keywordId                 The keyword_id value for the instance of the keyword in the specified group.

  Possible exceptions returned:

    error_logging.DUPLICATE_KEYWORD

*/
  function create_keyword
  (
    p_json_parameters                 json_object_t
  )
  return clob;

/*

  function create_keyword_group

  API Entry Point: createKeywordGroup

  The create_keyword_group procedure creates a new keyword group.

  Embedded parameter values:

    keywordGroup              The keyword group to be created.  This value maps to keyword_groups.keyword_group.

    description               The keyword group's description.  This value can be set to null.

    objectTypeIds             The objectTypeIds parameter is an embedded JSON array of object_type_id values.  This parameter is
                              used to specify the object types that this keyword group will be restricted to.
                              This value can be null;

    ignoreDuplicates          If set to OPTION_ENABLED duplicate entries will be ignored.

  Embedded values in the returned JSON string value:

    keywordGroupId            The keyword_group_id of the newly created keyword group.

*/

  function create_keyword_group
  (
    p_json_parameters                 json_object_t
  )
  return clob;

/*

  function create_object_type

  API Entry Point: createObjectType

  The create_object_type function creates a new object type in AsterionDB.  This function can only be called by a system
  administrator.

  Embedded parameter values:

    objectType                The object type to be created (e.g. 'Video Files', 'DICOM Images').

    tableName                 The name of the table that will store the objects (e.g. video_files, dicom_images).

    columnName                The name of the column that will be used to store the object data (e.g. video_data, dicom_image).

    dataType                  The data type (i.e. blob, clob) that will be used to store the object data.  Use the constants
                              BLOB_OBJECT_TYPE or CLOB_OBJECT_TYPE to specify the data
                              type.

    description               An optional value that describes the object type.

    htmlAcceptValue           The htmlAcceptValue parameter allows you to specify the <input> accept attribute value for a specific
                              object. This value is used to limit the types of files that can be uploaded.  Search the web for
                              HTML attribute:accept for further information.

    fileExtensions            The fileExtensions parameter is a JSON array of JSON objects containing all of the file extensions
                              to be created with the object. Each array element has the following attributes:

      fileExtension           The file extension (e.g. txt, pdf).  This value is required.

      mimeType                The associated mime-type.  The default value is application/octet-stream. This value is required.

      htmlElement             The HTML element (e.g. <object>) used to display the object, if any.  This value can be set to null.

  Embedded values in the returned JSON string value:

    objectTypeId              The object_type_id of the newly created object type.

    fileExtensions            This is an array of objects that allows you to determine the extensionId assigned to each
                              newly created fileExtension. Each array element has the following key/value pairs:

      fileExtension             The fileExtension

      extensionId               The fileExtensionId

*/

  function create_object_type
  (
    p_json_parameters                 json_object_t
  )
  return clob;

/*

  function create_suggested_keyword_value

  API Entry Point: createSuggestedKeywordValue

  The create_suggested_keyword_value function creates a new suggested keyword value.

  Embedded parameter values:

    keywordId                 The keyword_id value that corresponds to the keyword that a new suggested value will be
                              created for.

    keywordValue              The suggested keyword value.

    ignoreDuplicates          If set to OPTION_ENABLED duplicate entries will be ignored.

  Embedded values in the returned JSON string value:

    valueId                   The suggested_keywords.value_id value of the newly created suggested keyword value.

  Possible exceptions returned:

    error_logging.DUPLICATE_SUGGESTED_VALUE
    error_logging.NO_SUGGESTED_VALUE

*/

  function create_suggested_keyword_value
  (
    p_json_parameters                 json_object_t
  )
  return clob;

/*

  function create_uploaded_object

  API Entry Point: createUploadedObject

  The create_uploaded_object function is to be called by a middle-tier component that will be uploading a file to AsterionDB.  The
  caller typically responds to a web-application's initiation of an upload request.  This function will return a filename that
  can be used to write/stream the uploaded data.

  This function will upload a new file or a new version of an object as determined by the newVersion parameter.

  Embedded parameter values:

    sourcePath                The source path of the original file.  This parameter must be specified and the filename must end
                              with a valid file extension.

    modificationDate          If specified, the original modification date of the source file.  This is useful when you want to
                              record the modification date of the original file.  This value maps to
                              object_versions.ingested_file_mdate.  This value is specified as a unix timestamp value.

    gatewayName               If specified, the name of the DbObscura gateway that will be used to convey the file data into
                              AsterionDB.

    programName               If specified, the name of the program that will be used to write the object to AsterionDB.

    newVersion                The newVersion parameter causes the create_uploaded_file function to either create a new object or to
                              create a new version of an object.  Use the constant OPTION_ENABLED to signify that the uploaded file
                              will be a new version of an object. The default is OPTION_DISABLED.

    objectId                  The objectId parameter value allows you to specify the object_id when uploading a new version of an
                              object.


  Embedded values in the returned JSON string value:

    filename                  The filename to be used to access the object.
    objectId                  If you are uploading a new, unversioned object, the objectId item will contain the object_id of the
                              new object.

  Possible exceptions returned:

    error_logging.INVALID_FILE_TYPE
    error_logging.GATEWAY_OFFLINE
    error_logging.OBJECT_NOT_FOUND
    error_logging.IMMUTABLE_OBJECT
    error_logging.DELETED_OBJECT

*/

  function create_uploaded_object
  (
    p_json_parameters                 json_object_t
  )
  return clob;

/*

  function create_user_account

  API Entry Point: createUserAccount

  The createUserAccount procedure allows a system administrator to create a user into AsterionDB.

  This procedure can only be called by a user session that has been created by a system administrator and
  only after a user has been created in icam using icam.create_user_account.

  Embedded parameter values:

    userId                    The new user's user-id - returned by a call to icam.create_user_account.

  Possible exceptions returned:

    error_logging.PASSWORD_REQUIRED
    error_logging.NEW_USERS_NOT_ALLOWED
    error_logging.RESTRICTED_TO_DOMAIN
    error_logging.OWNER_ALREADY_EXISTS
    error_logging.USERNAME_TAKEN
    error_logging.EMAIL_ADDRESS_EXISTS

*/

  procedure create_user_account
  (
    p_json_parameters                 json_object_t
  );

/*

  procedure delete_keyword_group

  API Entry Point: deleteKeywordGroup

  The delete_keyword_group procedure deletes a keyword group, including references.  The references in the following tables will be
  deleted:

    object_type_keyword_groups
    suggested_keyword_values
    keyword_object_map
    keyword_values
    keywords

  Embedded parameter values:

    keywordGroupId            The keyword_groups.keyword_group_id of the keyword group to be deleted.

*/

  procedure delete_keyword_group
  (
    p_json_parameters                 json_object_t
  );

/*

  procedure delete_objects

  API Entry Point: deleteObjects

  The delete_objects procedure will delete one or more specified objects.  Deleting an object merely moves it to the 'recycle
  bin'.  For an object to be truly deleted, one must call restapi.purge_deleted_objects.

  Any object specified for deletion must be marked as a mutable object.

  Embedded parameter values:

    objectIds                 The objectIds value is a JSON array containing the objectIds of the objects you want to mark as
                              deleted.

  Possible exceptions returned:

    error_logging.IMMUTABLE_OBJECT

*/

  procedure delete_objects
  (
    p_json_parameters                 json_object_t
  );

/*

  procedure delete_suggested_keyword_value

  API Entry Point: deleteSuggestedKeywordValue

  The delete_suggested_keyword_value procedure deletes a suggested keyword value from the suggested_keyword_values table.

  Embedded parameter values:

    valueId                   The value_id of the row in suggested_keyword_values to be deleted.

*/

  procedure delete_suggested_keyword_value
  (
    p_json_parameters                 json_object_t
  );

/*

  procedure disable_drop_directory

  API Entry Point: disableDropDirectory

  The disable_drop_directory procedure call disables the AsterionDB drop directory within the DbObscura Gateway's mount point.

  Embedded parameter values:

    gatewayName               The name of the DbObscura Gateway host machine.

  Possible exceptions returned:

    error_logging.GATEWAY_OFFLINE

*/

  procedure disable_drop_directory
  (
    p_json_parameters                 json_object_t
  );

/*

  procedure enable_drop_directory

  API Entry Point: enableDropDirectory

  The enable_drop_directory procedure call enables the AsterionDB drop directory within the DbObscura Gateway's mount point.

  Embedded parameter values:

    gatewayName               The name of the DbObscura Gateway host machine.

  Possible exceptions returned:

    error_logging.GATEWAY_OFFLINE

*/

  function enable_drop_directory
  (
    p_json_parameters                 json_object_t
  )
  return clob;

/*

  procedure enable_object_type

  API Entry Point: enableObjectType

  The enable_object_type procedure will create the supporting data structures to store and manage the specified object type.

  Embedded parameter values:

    objectTypeId              The object_types.object_type_id value of the object type to be enabled.

    tablespaceName            The name of the tablespace to store the object data. If this parameter is not specified, the
                              value of object_vault_profile.default_lob_tablespace is used.

  Possible exceptions returned:

    error_logging.INVALID_PARAMETERS
    error_logging.INVALID_FILE_TYPE
    error_logging.INVALID_FILE_TYPE_ID
    error_logging.SUCCESS_WITH_INFO

*/

  procedure enable_object_type
  (
    p_json_parameters                 json_object_t
  );

/*

  function find_gateway

  API Entry Point: findGateway

  The find_gateway function allows a client to locate it's associated DbObscura Gateway. This function operates in three
  modes:

    Searching for a specified gateway by name by providing a gatewayName value.

    Searching for a gateway based on the host's name.  If you do not specify a gateway name and the client's IP address
    evaluates to the loopback address (i.e. 127.0.0.1) this function will attempt to find a gateway that matches the HTTP host
    server name.

    Searching for a gateway based on the client's IP address.  If you do not specify a gateway name and the client's IP address
    does not evaluate to the loopback address (i.e. 127.0.0.1) this function will attempt to find a gateway that matches the
    client's IP address.

  Embedded parameter values:

    gatewayName               The name of the gateway to search for.  This parameter can be set to null.

    httpHost                  The name of the HTTP host.  This should be filled in directly by the middle-tier listener - do not
                              depend upon the client to truthfully tell you their host name.

  Embedded values in the returned JSON string value:

    gatewayName               The name of the DbObscura Gateway that was found by this function.

    supportInfo               Support information about the DbObscura instance, including the process-id.

  Possible exceptions returned:

    error_logging.GATEWAY_OFFLINE

*/

  function find_gateway
  (
    p_json_parameters                 json_object_t
  )
  return clob;

/*

  function find_keyword_in_group

  API Entry Point: findKeywordInGroup

  The find_keyword_in_a_group function allows a client application to retrieve the keyword-id for a keyword within a keyword group.

  Embedded parameter values:

    keywordGroup              The keyword group.

    keyword                   The keyword.


  Embedded values in the returned JSON string value:

    The JSON object returned by this function contains the following properties:

      keywordId               The keywords.keyword_id value.

*/

  function find_keyword_in_group
  (
    p_json_parameters                 json_object_t
  )
  return clob;

/*

  function generate_object_filename

  API Entry Point: generateObjectFilename

  The generate_object_filename will generate a filename for an object thus allowing you to access the object as if it were a file.

  You must commit the transaction that calls generateObjectFilename to ensure that the filename exists before you call any other
  process or program that will use the filename.

  Embedded parameter values:

    objectId                  The object_id of the object that you want to generate a filename for.

    gatewayName               The DbObscura gateway that will be used to convey the file data into AsterionDB.

    accessMode                This value must be specified.  Use the constant values WRITE_ACCESS or
                              READ_WRITE_ACCESS as appropriate for your needs.

    linuxFileMode             This optional decimal value specifies the mode bit settings for user-exec, group and other for the
                              generated filename component.

    linuxSubdirMode           This optional decimal value specifies the mode bit settings for user-exec, group and other for the
                              generated sub-directory component.

    fileUserGroup             This optional value allows you to set the user:group ownership values for the generated filename
                              component. If this value is not specified, the user and group ownership values are determined by the
                              uid:gid settings of the process that is running the DbObscura gateway.

    subdirUserGroup           This optional value allows you to set the user:group ownership values for the generated sub-directory
                              component. If this value is not specified, the user and group ownership values are determined by the
                              uid:gid settings of the process that is running the DbObscura gateway.

    validUntil                This value, allows you to set the date at which the filename returned by this function
                              will expire.  This value is specified using the constants VALID_FOR_A_MINUTE, VALID_FOR_AN_HOUR,
                              VALID_FOR_A_DAY, NO_EXPIRATION or as a unix timestamp value. Default value is VALID_FOR_A_MINUTE.

    accessLimit               The create_an_object function will, by default, return a filename that will allow the object to be
                              opened once.  To increase the number of times the filename can be used to open the 'file', set the
                              accessLimit value accordingly.  Use UNLIMITED to disable the access limit.

    enforcePidSecurity        Set this parameter to OPTION_ENABLED to enable process-ID checking. See comments for the clientProcessId
                              parameter for more information.

    clientProcessId           If enforcePidSecurity is enabled, the process id of the program accessing the generated
                              filename must match the value of processId, or be a descendant (child) of the specified process.

    sessionMustBeActive       If sessionMustBeActive is enabled, the session that called this function must still be active when the
                              content is accessed.

    enforceIpSecurity         Set this parameter to OPTION_ENABLED to enable IP address checking. See comments for the clientIpAddress
                              parameter for more information.

    clientIpAddress           If enforceIpSecurity is enabled, the IP address of the DbObscurage gateway that processes the generated
                              filename must match the value specified by this parameter.

    allowTempFile             Setting allowTempFile to OPTION_ENABLED allows the program accessing an obscure file to create
                              a temporary file. Temporary files are redirected to the O/S's temp directory. The file extension
                              for the temporary file must be enrolled in the temporary_file_extensions table.

    disableStreamWrite        It may be necessary to disable the stream write feature when the accessing program hops around in the
                              object when writing (e.g. VirtualBox). Oracle doesn't like this (i.e. there's a bug).


  Embedded values in the returned JSON string value:

    filename                  A filename that can be used to access the object.

  Possible exceptions returned:

    error_logging.OBJECT_NOT_FOUND
    error_logging.DELETED_OBJECT
    error_logging.IMMUTABLE_OBJECT
    error_logging.VERSIONED_OBJECT
    error_logging.GATEWAY_OFFLINE
    error_logging.SHARING_VIOLATION

*/

  function generate_object_filename
  (
    p_json_parameters                 json_object_t
  )
  return clob;

/*

  function generate_object_weblink

  API Entry Point: generateObjectWeblink

  The generate_object_weblink function generates a weblink that can be used to access an object.  Unlike the
  generate_secure_weblink function, the weblink generated by this function will not expire and will always be valid
  provided that the object has not been deleted.

  Embedded parameter values:

    objectId                  The object_id of the object that you want to generate a weblink for.

    contentDisposition        Use STREAM_CONTENT or DOWNLOAD_CONTENT to specify the
                              whether the weblink can be used to stream or download the object.  The default value is
                              STREAM_CONTENT.

  Embedded values in the returned JSON string value:

    objectWeblink             A weblink that can be used to access the object.

  Possible exceptions returned:

    error_logging.INVALID_CONTENT_DISPOSITION
    error_logging.DELETED_OBJECT

*/

  function generate_object_weblink
  (
    p_json_parameters                 json_object_t
  )
  return clob;

/*

  function generate_secure_weblink

  API Entry Point: generateSecureWeblink

  The generate_secure_weblink function will return a weblink that will expire based upon specified conditions and parameters.
  Unlike the generate_object_weblink function, the weblink returned by this function may expire and become invalid.

  Embedded parameter values:

    objectId                  The object_id of the object that you want to generate a weblink for.

    contentDisposition        Use STREAM_CONTENT or DOWNLOAD_CONTENT to specify the
                              whether the weblink can be used to stream or download the object.  The default value is
                              STREAM_CONTENT.

    validUntil                This value, allows you to set the date at which the filename returned by this function
                              will expire.  This value is specified using the constants VALID_FOR_A_MINUTE, VALID_FOR_AN_HOUR,
                              VALID_FOR_A_DAY, NO_EXPIRATION or as a unix timestamp value. Default value is VALID_FOR_A_MINUTE.

    accessLimit               The create_an_object function will, by default, return a filename that will allow the object to be
                              opened once.  To increase the number of times the filename can be used to open the 'file', set the
                              accessLimit value accordingly.  Use UNLIMITED to disable the
                              access limit.

    restrictToIpAddress       If a value is specified, the weblink will be restricted to clients from the specified IP address.

    weblinkPassword           If a value is specified for weblinkPassword, the user will be required to enter a password in order
                              to access the weblnk and corresponding object.  This can be a user specified value or one that is
                              generated by calling the restapi.generate_weblink_password function.

    note                      A notation to be associated with the secure weblink

  Embedded values in the returned JSON string value:

    secureWeblink             A weblink that can be used to securely access the object.

  Possible exceptions returned:

    error_logging.INVALID_CONTENT_DISPOSITION
    error_logging.DELETED_OBJECT
    error_logging.SHARING_VIOLATION

*/

  function generate_secure_weblink
  (
    p_json_parameters                 json_object_t
  )
  return clob;

/*

  function generate_weblink_password

  API Entry Point: generateWeblinkPassword

  The generate_weblink_password function allows a client application to generate a password that a user will have to enter in order
  to access the content referenced by a secure weblink.

  The client application and the end user are responsilbe for communicating the weblink password to those that receive the
  weblink.

  Embedded parameter values:

    There are no required parameters.

  Embedded values in the returned JSON string value:

    weblinkPassword           A password that can be used when calling the restapi.generate_secure_weblink function.

*/

  function generate_weblink_password
  (
    p_json_parameters                 json_object_t
  )
  return clob;

/*

  function get_acceptable_object_types

  API Entry Point: getAcceptableObjectTypes

  The get_acceptable_object_types function allows a client application to determine the acceptable object types when uploading
  files to AsterionDB.  The returned information contains JSON arrays that provides the file extensions and HTML accept values
  that will be allowed when a web application employs the <input type="file" ...>  HTML tag in order to upload a file.
  See the following link for more information:

    https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes/accept

  Note that only the file extensions and HTML accept values for the object types that are actually enabled for use in an
  installation of AsterionDB will be returned by this function.

  Embedded parameter values:

    There are no required parameters.

  Embedded values in the returned JSON string value:

    htmlAcceptValues          This is a JSON array of file-type group specifiers (i.e. audio/*, image/*, video/*) which allow a web
                              application to specify a group of file types (e.g. all audio files) as acceptable files for upload.

    fileExtensions            This is a JSON array of specific file extensions that will be accepted when a file is uploaded.

*/

  function get_acceptable_object_types
  (
    p_json_parameters                 json_object_t
  )
  return clob;

/*

  function get_access_detail

  API Entry Point: getAccessDetail

  The get_access_detail function returns the access detail for a given file_key.

  Embedded parameter values:

    fileKey                   The file_key value.

  Embedded values in the returned JSON string value:

    openTimestamp             Timestamp for when the file was opened.

    closeTimestamp            Timestamp for when the file was closed.

    bytesRead                 The number of bytes read.

    bytesWritten              The number of bytes written.

*/

  function get_access_detail
  (
    p_json_parameters                 json_object_t
  )
  return clob;

/*

  function get_api_error_log

  API Entry Point: getApiErrorLog

  The get_api_error_log function allows a system administrator to retrieve all of the errors logged in AsterionDB.

  This function can only be called by a user session that has been created by a system administrator.

  Embedded parameter values:

    There are no required parameters.

  Embedded values in the returned JSON string value:

    The JSON object returned by this function contains an array of entries from the api_errors table.

      errorTimestamp          A Unix timestamp value indicating the date and time that the error was logged.

      errorId                 A system generated error identifier.

      username                The username associated with the error.

      errorCode               An Oracle generated error code.  Note, values between 20,000 and 20,999 are AsterionDB specific error
                              codes.

      errorMessage            The error message.

      jsonParameters          The json_parameters associated with the error/request.

*/

  function get_api_error_log
  (
    p_json_parameters                 json_object_t
  )
  return clob;

/*

  function get_assignable_keywords

  API Entry Point: getAssignableKeywords

  The get_assignable_keywords function returns a list of keywords that can be applied to the selected object(s).  Note that the set
  of keywords returned depends upon the types of objects selected.  When the objects are all of one type, the keywords selected are
  those that apply to all object types and those that are specific to the object type.  When more than one object type is selected,
  the set of returned keywords is restricted to those that apply to all object types and those that apply to the group of selected
  object types.

  Embedded parameter values:

    objectTypeIds             This is a JSON array of selected object_type_id values.

  Embedded values in the returned JSON string value:

    The JSON object returned by this function contains an array of assignable keywords with the following properties:

      keywordGroup            The keyword_groups.keyword_group value.

      description             The keyword_groups.description value.

      keyword                 The assignable keyword.  Value derives from the keywords.keyword table.

      userInputHandling       The userInputHandling value governs how the client interface is to handle user input for this keyword
                              value.  Possible values are:

                                UIH_NO_SUGGESTIONS
                                UIH_STATIC_LIST
                                UIH_DYNAMIC_LIST

      keywordGroupId          The keyword_groups.keyword_group_id value.

      keywordId               The keyword.keyword_id value.

      keywordId               The keywords.keyword_id value.

      keywordValueType        The type of value the keyword accepts.  Possible values are:

                                KVT_CHARACTER
                                KVT_DATE
                                KVT_FLOAT
                                KVT_INTEGER
                                KVT_JSON
                                KVT_TIME
                                KVT_TIMESTAMP
                                KVT_TRUE_FALSE
                                KVT_YES_NO

*/

  function get_assignable_keywords
  (
    p_json_parameters                 json_object_t
  )
  return clob;

/*

  function get_assigned_keywords

  API Entry Point: getAssignedKeywords

  The get_assigned_keywords function returns the keywords that are assigned to an object or a group of objects.  Note that when
  more than one object is specified, the set of returned keywords is the intersection of all keywords assigned to the group of
  objects (i.e. the keywords in common).

  Embedded parameter values:

    objectIds                 This is a JSON array of selected object_id values.

    assignedKeyword           If specified, the returned set will only contain values for the indicated keyword.

  Embedded values in the returned JSON string value:

    The JSON object returned by this function contains an array of assigned keywords with the following properties:

      keyword                 The keywords.keyword value of the assigned keyword.

      keywordId               The keywords.keyword_id value of the assigned keyword.

      keywordValueType        The type of value the keyword accepts.  Possible values are:

                                KVT_CHARACTER
                                KVT_DATE
                                KVT_TIMESTAMP
                                KVT_FLOAT
                                KVT_INTEGER
                                KVT_JSON
                                KVT_TIME
                                KVT_TRUE_FALSE
                                KVT_YES_NO

      characterValue          The corresponding character value for assigned keyword where the keywordValueType value is

                                KVT_CHARACTER
                                KVT_TRUE_FALSE
                                KVT_YES_NO

      integerValue            The corresponding integer value for the assigned keyword.

      floatingPointValue      The corresponding floating point value for the assigned keyword.

      jsonValue               The value if the value-type is KVT_JSON.

      dateValue               The corresponding date value for the assigned keyword as a Unix timestamp.

      timestampValue          The corresponding timestamp value for the assigned keyword as a Unix timestamp.

      userInputHandling       The userInputHandling value governs how the client interface is to handle user input for this keyword
                              value.  Possible values are:

                                UIH_NO_SUGGESTIONS
                                UIH_STATIC_LIST
                                UIH_DYNAMIC_LIST

      valueId                 The keyword_values.value_id value of the assigned keyword.

      keywordGroupId          The keyword_groups.keyword_group_id value of the assigned keyword.

      keywordGroup            The keyword_groups.keyword_group value of the assigned keyword.

*/

  function get_assigned_keywords
  (
    p_json_parameters                 json_object_t
  )
  return clob;

/*

  function get_dbtwig_errors

  API Entry Point: getDbTwigErrors

  The get_dbtwig_errors function allows a system administrator to retrieve all of the errors logged the DbTwig middle-tier component.

  This function can only be called by a user session that has been created by a system administrator.

  Embedded parameter values:

    There are no required parameters.

  Embedded values in the returned JSON string value:

    The JSON object returned by this function contains an array of entries from the api_errors table.

      errorTimestamp          A Unix timestamp value indicating the date and time that the error was logged.

      errorCode               An Oracle generated error code.  Note, values between 20,000 and 20,999 are AsterionDB specific error
                              codes.

      errorMessage            The error message.

      jsonParameters          The json_parameters associated with the error/request.

*/

  function get_dbtwig_errors
  (
    p_json_parameters                 json_object_t
  )
  return clob;

/*

  function get_enabled_object_types

  API Entry Point: getEnabledObjectTypes

  The get_enabled_object_types function allows a client application to determine the types of objects that have been enabled for
  storage in AsterionDB.

  Embedded parameter values:

    There are no required parameters.

  Embedded values in the returned JSON string value:

    The JSON object returned by this function contains an array of enabled object types with the following properties:

      objectType              The object_types.object_type value of the object type that has been enabled in AsterionDB.

      objectTypeId            The object_types.object_id value of the object type that has been enabled in AsterionDB.

*/

  function get_enabled_object_types
  (
    p_json_parameters                 json_object_t
  )
  return clob;

/*

  function get_framework_status

  API Entry Point: getFrameworkStatus

  The get_framework_status function allows a client application to determine the status of the underlying AsterionDB services -
  DbObscura, DbPluginServer and DbStreamer.

  This function can only be called by a user session that has been created by a system administrator.

  Embedded parameter values:

    There are no required parameters.

  Embedded values in the returned JSON string value:

    The returned JSON string contains three properties:

      gatewayStatus

      pluginServerStatus

      streamingServerStatus

    Each of these properties contains a JSON array of entries describing the status of each component.

    The entries for gatewayStatus contain the following properties:

      gatewayName             The name of the DbObscura gateway.

      gatewayStatus           The DbObscura gateway's status.

      version                 The DbOBscura gateway's version number.

    The entries for pluginServerStatus contain the following properties:

      pluginName              The name of the DbPluginServer.

      version                 The DbPluginServer's version number.

    The entries for streamingServerStatus contain the following properties:

      serverName              The name of the DbStreamer server.

      serverStatus            The DbStreamer server's status.

      version                 The DbStreamer server's version number.

*/

  function get_framework_status
  (
    p_json_parameters                 json_object_t
  )
  return clob;

/*

  function get_keyword_groups

  API Entry Point: getkeywordGroups

  The get_keyword_groups function allows a client application to retrieve a user's keyword groups.

  Embedded parameter values:

    There are no required parameters.

  Embedded values in the returned JSON string value:

    The JSON object returned by this function contains an array of keyword groups with the following properties:

      keywordGroup            The keyword group's name.

      keywordGroupId          The keyword group's ID value.

      description             A description of the keyword group.

*/

  function get_keyword_groups
  (
    p_json_parameters                 json_object_t
  )
  return clob;

/*

  function get_keyword_value_types

  API Entry Point: getKeywordValueTypes

  The get_keyword_value_types function allows a client application to determine the types of values a keyword can accept.  This
  function is utilized to allow the user to pick from a list of value types when creating a new keyword.

  Embedded parameter values:

    There are no required parameters.

  Embedded values in the returned JSON string value:

    The JSON object returned by this function contains an array of keyword value types with the following property:

      keywordValueType        The keyword value type.  Possible values are:

                                KVT_CHARACTER
                                KVT_DATE
                                KVT_TIMESTAMP
                                KVT_FLOAT
                                KVT_INTEGER
                                KVT_JSON
                                KVT_TIME
                                KVT_TRUE_FALSE
                                KVT_YES_NO

*/

  function get_keyword_value_types
  (
    p_json_parameters                 json_object_t
  )
  return clob;

/*

  function get_keyword_values

  API Entry Point: getKeywordValues

  The get_keyword_values function allows a client application to determine, based upon previous keyword value selections, the set
  of keywords values available for a given keyword.  Consider the following situation of three objects with keywords and values.

    1.  color/green ; finish/glossy
    2.  color/blue ; finish/satin
    3.  color/green ; finish/matte

  If the client application has selected for objects with a keyword combination of color/green the resulting keyword value set for
  the keyword finish will include matte and glossy and exclude satin.

  Embedded parameter values:

    viewType                  The type of object view to query.  Possible values are:

                                OVT_CATALOGED
                                OVT_DELETED
                                OVT_SHARED

    matchAnyOrAll             'All' will return rows that match all selected keyword values. 'Any' will return rows that match any
                              selected keyword.

    keywordId                 The keyword_groups.keyword_id value of the keyword that the resulting set of keyword values
                              will be for.

    selectedKeywordValues     The selectedKeywordValues parameter is a JSON array of keyword_values.value_id values that specify
                              the keyword values that have been previously selected.

  Embedded values in the returned JSON string value:

    The JSON object returned by this function contains an array of keyword values with the following properties:

      keywordValue            The keyword value.

      valueId                 The keyword value's ID.

*/

  function get_keyword_values
  (
    p_json_parameters                 json_object_t
  )
  return clob;

/*

  function get_keywords

  API Entry Point: getKeywords

  The get_keywords function allows a client application to retrieve the keywords that have been assigned to a keyword
  group.

  Embedded parameter values:

    keywordGroupId            The keyword_groups.keyword_group_id value which specifies the keyword group of interest.


  Embedded values in the returned JSON string value:

    The JSON object returned by this function contains an array of keywords with the following properties:

      keyword                 The keywords.keyword value.

      keywordId               The keywords.keyword_id value.

      keywordGroupId          The keyword_groups.keyword_group_id value.

      keywordId               The keywords.keyword_id value.

      userInputHandling       The keywords.user_input_handling value.

      keywordValueType        The type of value the keyword accepts.  Possible values are:

                                KVT_CHARACTER
                                KVT_DATE
                                KVT_TIMESTAMP
                                KVT_FLOAT
                                KVT_INTEGER
                                KVT_JSON
                                KVT_TIME
                                KVT_TRUE_FALSE
                                KVT_YES_NO

*/

  function get_keywords
  (
    p_json_parameters                 json_object_t
  )
  return clob;

/*

  function get_login_page_settings

  API Entry Point: getLoginPageSettings

  The get_login_page_settings allows a client application to determine the settings for the login page.  Client
  applications use this information to determine the features to enable in the user interface.

  Embedded parameter values:

    There are no required parameters.

  The JSON object returned by this function will contain the following properties:

    profileName               The name of the AsterionDB installation.

    documentationLink         A link to the AsterionDB Documentation.

    smtpEnabled               If enabled, the AsterionDB platform can utilize outbound SMTP Email capabilities.

*/

  function get_login_page_settings
  (
    p_json_parameters                 json_object_t
  )
  return clob;

/*

  function get_object_data

  API Entry Point: getObjectData

  The get_object_data function allows a client application to directly access an object's data without having to utlize a weblink
  or generate a dynamic filename.

  Embedded parameter values:

    objectId                  The object ID of the object to retrieve.

  Embedded values in the returned JSON string value:

    dataType                  The object's data type.  Possible values are:

                                CLOB_OBJECT_TYPE
                                BLOB_OBJECT_TYPE

    mimeType                  The object's mime-type.

    data                      The object's data.

  Possible exceptions returned:

    error_logging.OBJECT_NOT_FOUND

*/

  function get_object_data
  (
    p_json_parameters                 json_object_t
  )
  return clob;

/*

  function get_object_gateway_history

  API Entry Point: getObjectGatewayHistory

  The get_object_gateway_history function allows a client application to retrieve an object's gateway usage history.

  Embedded parameter values:

    objectId                  The object's ID.

  The JSON object returned by this function contains an array of streaming log entries the following properties:

    creationDate              The date the gateway filename was created.

    lastAccess                The date the gateway filename was last used to access the object.

    accessMode                The access mode (read, write, read/write) of the gateway filename.

    accessCount               The number of times the gateway filename was used in an 'open' statement.

    accessLimit               The maximum number of times the gateway filename can be used in an 'open' statement.

    accessDetails             If the captureAccessDetails flag is set, this JSON array will contain entries for:

                                openTimestamp
                                closeTimestamp
                                bytesRead
                                bytesWritten

*/

  function get_object_gateway_history
  (
    p_json_parameters                 json_object_t
  )
  return clob;

/*

  function get_object_streaming_history

  API Entry Point: getObjectStreamingHistory

  The get_object_streaming_history function allows a client application to retrieve an object's streaming history.

  Embedded parameter values:

    objectId                  The object's ID.

  The JSON object returned by this function contains an array of log entries with the following properties:

    startTime                 The date and time the streaming operation started, in Unix timestamp format.

    endTime                   The date and time the streaming operation ended, in Unix timestamp format.

    serverName                The name of the DbStreamer server that performed the streaming operation.

    weblinkToken              The AsterionDB Secure Weblink Token, if one was used, to access the content.

    userAgent                 The browser's user-agent value.

    bytesTransmitted          The number of bytes transmitted.

    clientIpAddress           The IP address of the browser that initiated the request.

    referer                   The webpage, if one was used, to access the content.

    note                      An optional note associated with a secure weblink.

*/

  function get_object_streaming_history
  (
    p_json_parameters                 json_object_t
  )
  return clob;

/*

  function get_object_type_id

  API Entry Point: getObjectTypeId

  The get_object_type_id function allows a client applicaiton to determine the object_type_id for a given object_type.

  Embedded parameter values:

    objectType                  The object_type to be queried. The comparison is case insensitive.

  Embedded values in the returned JSON string value:

    objectTypeId                The returned object_type_id value

*/

  function get_object_type_id
  (
    p_json_parameters                 json_object_t
  )
  return clob;

/*

  function get_object_type_restrictions

  API Entry Point: getObjectTypeRestrictions

  The get_object_type_restrictions function allows a client application to determine the types of objects that a keyword group is
  restricted to.

  Embedded parameter values:

    keywordGroupId            The keyword_groups.keyword_group_id of the keyword group associated with the returned set of object
                              type restrictions.

  Embedded values in the returned JSON string value:

    The JSON object returned by this function contains an array of object types with the following properties:

      objectType              The object_types.object_type value of the object type that is restricted to the specified keyword
                              group.

      objectTypeId            The object_types.object_type_id value of the object type that is restricted to the specified keyword
                              group.

*/

  function get_object_type_restrictions
  (
    p_json_parameters                 json_object_t
  )
  return clob;

/*

  function get_object_types

  API Entry Point: getObjectTypes

  The get_object_types function allows a client application to determine the types of objects supported by AsterionDB.

  This function can only be called by a user session that has been created by a system administrator.

  Embedded parameter values:

    There are no required parameters.

  Embedded values in the returned JSON string value:

    The JSON object returned by this function contains an array of supported object types with the following properties:

      objectType              The object_types.object_type value.

      objectTypeId            The object_types.object_type_id value.

      tableName               The object_types.table_name value.  This is the table that is used to store the objects.

      columnName              The object_types.column_name value.  This is the name of the column that is used to store the object
                              data.

      dataType                The object_types.data_type value.

      description             The object_types.description value.

      enabled                 The object_types.enabled value.

      htmlAcceptValue         The htmlAcceptValue parameter allows you to specify the <input> accept attribute value for a specific
                              object. This value is used to limit the types of files that can be uploaded.  Search the web for
                              HTML attribute:accept for further information.

      fileExtensions          A JSON array of file extensions associated with the object type. The entry in the array contain the
                              following elements:

                                fileExtension
                                mimeType
                                htmlElement
                                extensionId

*/

  function get_object_types
  (
    p_json_parameters                 json_object_t
  )
  return clob;

/*

  function get_object_vault_profile

  API Entry Point: getObjectVaultProfile

  The get_object_vault_profile allows a client application to determine the AsterionDB SecureObject Vault profile.  Client
  applications use the profile information to determine the features to enable in the user interface.

  Embedded parameter values:

    There are no required parameters.

  The JSON object returned by this function will contain the following properties:

    profileName               The name of the AsterionDB installation.

    allowNewUsers             If enabled, new users can be created

    sharingEnabled            If enabled, sharing of objects among users is allowed.

    documentationLink         A link to the AsterionDB Documentation.

    signupPageEnabled         If enabled, new user's can sign up on the login page.

    smtpEnabled               If enabled, the AsterionDB platform can utilize outbound SMTP Email capabilities.

    tempFileHandlingEnabled   A flag indicating whether temporary file redirect handling is enabled. Possible values are
                              OPTION_ENABLED and OPTION_DISABLED.

    installedExtensions       A JSON array containing information on installed extensions to AsterionDB. Each entry in the
                              array contains the following elements:

                              extensionName
                              extensionEnabled

    passwordStrength          The password strength that will be enforced. Valid integer values are:

                                2 - Average
                                3 - Strong
                                4 - Very Strong

    captureAccessDetail       If enabled, filesystem gateway access details will be captured.

*/

  function get_object_vault_profile
  (
    p_json_parameters                 json_object_t
  )
  return clob;

/*

  function get_objects

  API Entry Point: getObjects

  The get_vault_objects function allows a client application to retrieve objects from AsterionDB.

  Embedded parameter values:

    viewType                  The type of object view to query. This is a required parameter. Possible values are:

                                OVT_CATALOGED
                                OVT_UNCATALOGED
                                OVT_DELETED
                                OVT_SHARED

    selectedKeywordsAndValues If specified, an array of objects containing either a set of ID values or a set of actual values.
                              Specifying values by ID allows you to directly select based on ID value. Specifying the actual
                              values for keyword group, keyword and keyword value allow you to skip the step of looking up the
                              corresponding ID values.

                              The set of ID values is:

                                keywordId: The keyword_id of the selected keyword.

                                valueId: If not null, this is the value_id of the selected keyword value. Note that in
                                         the case of one keyword being selected the corresponding valueId is not required.
                                         Similarly, when more than one keywords has been selected, the corresponding valueId
                                         is not required for the last keyword.  This allows the get_vault_objects function to
                                         match for objects that are associated with the keyword without regard to the corresponding
                                         keyword value.

                                operator: Valid values are '=' or '!=' based on the keyword value type.

                              The set of values is:

                                keywordGroup: The keyword group

                                keyword: The keyword in the group

                                keywordValue: The keyword value

                                operator: Valid values are '=' or '!=' based on the keyword value type.

    objectTypeIds             If specified, an array of selected object_type_id values.

    sharedOption              If specified, the sharedOption limits the returned set of shared objects.  Possible values are:

                                ALL_SHARED_OBJECTS
                                SHARED_WITH_PUBLIC
                                SHARED_WITH_USER

                              The sharedOption value is only evaluated when querying the shared object view.  Setting the value of
                              sharedOption to null is equivalent to ALL_SHARED_OBJECTS.

    matchAnyOrAll             'All' will return objects where all of the selected keywords and values are matched.
                              'Any' will return objects that match any of the selected keywords.

    columnsToReturn           If specified, an array of objects containing the columns to return. The columns that can be specified
                              in this array can be found by looking at the layout of the cataloged_objects, deleted_objects, shared_objects
                              and uncataloged_objects views. Each element in the columnsToReturn array will have the following
                              key/value pairs:

                                columnName - The name (key) of the column
                                column - The column to be returned

  The JSON object returned by this function contains an array of objects with the following properties:

    sourcePath                The object's source path.

    objectType                The object type.

    objectId                  The object id.

    fileExtension             The object's file extension.

    creationMethod            The method used to create the object.

    gateway                   The DbObscura Gateway server associated with the object, if any.

    shareStatus               The sharing status for the object.

    programUsedToCreate       The program used to create the object, if known.

    mimeType                  The object's mime type.

    htmlElement               The HTML element used to display/interact with the object.

    objectTypeId              The object_type_id value.

    objectName                The object's name.

    contentLength             The actual content length.

    extensionId               The object's file extension id.

    versionedObject           A flag indicating whether the object is versioned.  The constant value
                              OPTION_ENABLED indicates that the object is versioned.

    versionsToRetain          The number of versions to retain.  Note that the data for trimmed versions is removed.
                              The associated metadata (links, access history) is retained.  Set this value to
                              UNLIMITED to allow for the retention of an unlimited number of
                              versions.  The value can not be set to zero.

    versionsHaveSameName      This value determines whether a newly uploaded version's object name must match
                              the existing object's name.  Use the constants OPTION_ENABLED and
                              OPTION_DISABLED to set this value.

    captureAccessDetail       If enabled, filesystem gateway access details will be captured.

    keywordList               For uncataloged objects, this value is a concatenated string of keyword/value pairs
                              associated with the object.

    immutableObject           A flag indicating whether the object is immutable.  An immutable object can not be changed in any
                              way.  The constant value OPTION_ENABLED indicates that the object is immutable.

    immutableKeywords         A flag indicating whether the keywords for the object are immutable.

    ownerName                 For shared objects, the owner name is a concatenation of object owner's "last_name, first_name".

    creationDate              The date the object was created.  Expressed in Unix timestamp format.

    modificationDate          The date the object was last modified.  Expressed in Unix timestamp format.

    lastAccessDate            The date the object was accessed last.  Expressed in Unix timestamp format.

    lastMetadataChangeDate    The date the object's was last modified.  Expressed in Unix timestamp format.

    ingestedFileCDate         If available from the source file system, the object's creation date.  Expressed in Unix timestamp
                              format.

    ingestedFileMDate         If available from the source file system, the object's modification date.  Expressed in Unix timestamp
                              format.

    ingestedFileADate         If available from the source file system, the date the object was last accessed.  Expressed in Unix
                              timestamp format.

*/

  function get_objects
  (
    p_json_parameters                 json_object_t
  )
  return clob;

  function get_objects_by_id
  (
    p_json_parameters                 json_object_t
  )
  return clob;

/*

  function get_query_keywords

  API Entry Point: getQueryKeywords

  The get_query_keywords function allows a client application to retrieve the currently valid set of keywords that can be used to
  search for objects.  This function takes into consideration the previously selected keyword/value pairs when determining the
  valid set of keywords to be returned.  Consider the following situation of three objects with keywords and values.

    1.  color/green ; finish/glossy ; texture/smooth
    2.  color/blue ; finish/satin ; texture/rough ; final-approval/yes
    3.  color/green ; finish/matte ; texture/smooth

  If the client application has selected for objects with a keyword combination of color/blue the resulting set of keywords
  will be finish, texture and final-approval.

  Returned keywords are also restricted such that only those keyword groups that are not associated with any object types and
  keyword groups that are specifically associated with the selected object types are returned.

  When retrieving shared objects, the returned set can be restricted by the setting of sharedOption.

  Embedded parameter values:

    viewType                  The type of object view to query.  Possible values are:

                                OVT_CATALOGED
                                OVT_DELETED
                                OVT_SHARED

    matchAnyOrAll             'All' will return keywords for objects where all of the selected keywords and values are matched.
                              'Any' will return keywords for objects that match any of the selected keywords.

    selectedKeywordsAndValues An array of objects containing:

                                keywordId - the selected keyword_id value

                                valueId - the selected value_id value

    objectTypeIds             An array of selected object_type_id values.

    sharedOption              The sharedOption limits the returned set of shared objects.  Possible values are:

                                ALL_SHARED_OBJECTS
                                SHARED_WITH_PUBLIC
                                SHARED_WITH_USER

                              The sharedOption value is only evaluated when querying the shared object view.  Omitting the
                              sharedOption value is equivalent to specifying ALL_SHARED_OBJECTS.

  The JSON object returned by this function contains an array of keyword entries with the following properties:

    lastName                  The lastName value is only provided when querying for shared objects.  It is the last name of the
                              owner of the object that is associated with the returned keyword.

    firstName                 The firstName value is only provided when querying for shared objects. It is the first name of the
                              owner of the object that is associated with the returned keyword.

    keywordGroup              The keyword group that the returned keyword is a part of.

    keyword                   The returned keyword.

    keywordGroupId            The keyword_group.keyword_group_id value.

    keywordId                 The keyword.keyword_id value.

    keywordId                 The keywords.keyword_id value.

    keywordValueType          The keywords.keyword_value_type value.

*/

  function get_query_keywords
  (
    p_json_parameters                 json_object_t
  )
  return clob;

/*

  function get_resource_utilization_data

  API Entry Point: getResourceUtilizationData

  The get_resource_utlization_data function allows a client application to retrieve the user's resource utilization data.

  Embedded parameter values:

    There are no required parameters.

  The JSON object returned by this function contains an object with three items:

    totalUtilization          The totalUtilization item is a JSON object with the following properties:

      itemCount               The total number of items owned by the user.

      totalUtilization        The total net storage amount (not a gross storage value).

    existingObjects           The existingObjects item is a JSON array with the following properties:

      objectType              The object type.

      itemCount               The total number of items of this object type.

      byteTotal               The total net byte total of all items (not a gross storage value).

    deletedObjects            The deletedObjects item is a JSON array with the following properties:

      objectType              The object type.

      itemCount               The total number of items of this object type.

      byteTotal               The total net byte total of all items (not a gross storage value).

*/

  function get_resource_utilization_data
  (
    p_json_parameters                 json_object_t
  )
  return clob;

/*

  function get_secure_weblink_info

  API Entry Point: getSecureWeblinkInfo

  The get_secure_weblink_info allows a client application to retrieve the information needed in order to process a secure
  weblink generated by a call to restapi.generate_secure_weblink.

  Embedded parameter values:

    weblinkToken              The secure weblink token.

  The JSON object returned by this function contains the following properties:

    objectName                The name of the object.

    fileExtension             The object's file extension.

    objectId                  The object id.

    accessCount               The number of times the object has been accessed by the secure weblink.

    accessLimit               The limit on the number of times the object can be accessed by the secure weblink. A value of
                              UNLIMITED indicates that there is no limit.

    validUntil                If not null, the value of validUntil indicates that date and time that the secure weblink will expire.

    firstName                 The object owner's first name.

    lastName                  The object owner's last name.

    passwordRequired          If a password is required before access to the secure content can be granted, the value of
                              passwordRequired will be set to OPTION_ENABLED.

    contentDisposition        The contentDisposition value indicates how the browser is to handle the content (e.g. stream vs.
                              download).  The value of content disposition will be STREAM_CONTENT or
                              DOWNLOAD_CONTENT.

    htmlElement               The value of htmlElement indicates the HTML element to be used to display/interpret the object.

    mimeType                  The object's mime type.

    secureStream              If access to the secure content does not require a password then the value of secureStream contains
                              a link to the content.

*/

  function get_secure_weblink_info
  (
    p_json_parameters                 json_object_t
  )
  return clob;

/*

  function get_shared_keyword_values

  API Entry Point: getSharedKeywordValues

  The get_shared_keyword_values function allows a client application to determine, based upon previous keyword value selections,
  the set of shared objects with keywords values available for a given keyword.  Consider the following situation of three objects
  with owners, keywords and values.

    1. user1 ;  color/green ; finish/glossy
    2. user1 ;  color/blue ; finish/satin
    3. user2 ;  color/green ; finish/matte

  If the client application has selected for objects from user1 with a keyword combination of color/green the resulting keyword
  value set for the keyword finish will contain glossy only.

  Embedded parameter values:

    keywordId                 The keyword_groups.keyword_id value of the keyword that the resulting set of keyword values
                              will be for.

    selectedKeywordsAndValues This is an array of objects containing the following items:

                                keywordId - The selected keyword_object_map.keyword_id value.

                                valueId - The selected value_id of the keyword value.

  Embedded values in the returned JSON string value:

    The JSON object returned by this function contains an array of keyword values with the following properties:

      keywordValue            The keyword value.

      valueId                 The keyword value's ID.

*/

  function get_shared_keyword_values
  (
    p_json_parameters                 json_object_t
  )
  return clob;

  function get_shared_objects_by_id
  (
    p_json_parameters                 json_object_t
  )
  return clob;

/*

  function get_static_suggestion_list

  API Entry Point: getStaticSuggestionList

  The get_static_suggestion_list allows a client application to retrieve the static set of suggested keyword values for a specified
  keyword in a group.

  Embedded parameter values:

    keywordId                 The static set of suggested keyword values will be returned for the keyword in a group specified by
                              keywordId.

  The JSON object returned by this function contains an array of suggested keyword value entries with the following properties:

    keywordValue              The suggested keyword value.

    keywordValueType          The keyword value type.  Possible values are:

                                KVT_CHARACTER
                                KVT_DATE
                                KVT_FLOAT
                                KVT_INTEGER
                                KVT_JSON
                                KVT_TIME
                                KVT_TIMESTAMP


    valueId                   The suggested keyword value's value_id.

*/

  function get_static_suggestion_list
  (
    p_json_parameters                 json_object_t
  )
  return clob;

/*

  function get_stored_credentials

  API Entry Point: getStoredCredentials

  This function allows a system administrator to retrieve the names of the stored credentials in the database.

  This function can only be called by a user session that has been created by a system administrator.

  Embedded parameter values:

    There are no required parameters.

  The JSON object returned by this function contains an array of stored credential objects with the following properties:

    credentialName            The credential name found in the user_credentials database view

*/

  function get_stored_credentials
  (
    p_json_parameters                 json_object_t
  )
  return clob;

/*

  function get_suggestions

  API Entry Point: getSuggestions

  The get_suggestions function allows a client application to retrieve the static or dynamic list of suggested keyword values for
  a specified keyword in a group.

  Embedded parameter values:

    keywordId                 The set of suggested keyword values will be returned for the keyword in a group specified by
                              keywordId.

  The JSON object returned by this function contains an array of suggested keyword value entries with the following properties:

    keywordValue              The suggested keyword value.

*/

  function get_suggestions
  (
    p_json_parameters                 json_object_t
  )
  return clob;

/*

  function get_support_info

  API Entry Point: getSupportInfo

  The get_support_info function allows a client application to retrieve relevant support and version information from AsterionDB.
  Embedded parameter values:

    There are no required parameters.

  The returned JSON string contains the following properties:

    serverInfo                A JSON object with the following elements:

                                profileName
                                gitTag
                                gitBranch

    gateways                  A JSON array that lists the available gateway servers. Each entry in the array has the following
                              elements:

                                gatewayName
                                gitTag
                                gitBranch
                                buildDate
                                buildTime
                                gatewayProcessId

    pluginServers             A JSON array that lists the available plugin servers. Each entry in the array has the following elements:

                                pluginServer
                                gitTag
                                gitBranch
                                buildDate
                                buildTime
                                pluginModules - A JSON array of plugin modules registered with a plugin server.

    streamingServers          A JSON array that lists the available streaming servers. Each entry in the array has the following elements:

                                serverName
                                gitTag
                                gitBranch
                                buildDate
                                buildTime

    extensions                A JSON array that lists the available extensions to AsterionDB.

    databaseVersion           The Oracle database version number.

    databaseClientVersion     The Oracle client version number.

    dbTwigListener            The DbTwig Listner (i.e. middle-tier component) version number.

*/

  function get_support_info
  (
    p_json_parameters                 json_object_t
  )
  return clob;

/*

  function get_system_permissions

  API Entry Point: getSystemPermissions

  The get_system_permissions function allows a system administrator to determine the system permissions supported by AsterionDB.

  This function can only be called by a user session that has been created by a system administrator.

  Embedded parameter values:

    There are no required parameters.

  The JSON object returned by this function contains an array of system permission objects with the following properties:

    permission                The system permission supported by AsterionDB.  The set of permissions returned by this function
                              varies based on the options supported by AsterionDB.

    permissionId              The system permission_id value.

    grantedByDefault          A flag indicating if the system permission is granted by default.  Possible values are
                              OPTION_ENABLED and OPTION_DISABLED.

*/

  function get_system_permissions
  (
    p_json_parameters                 json_object_t
  )
  return clob;

/*

  function get_system_settings

  API Entry Point: getSystemSettings

  The get_system_settings function allows a system administrator to retrieve the AsterionDB system options and settings.

  This function can only be called by a user session that has been created by a system administrator.

  Embedded parameter values:

    There are no required parameters.

  Embedded values in the returned JSON string value:

    profileName               The AsterionDB system profile name.

    websiteRootAddress        The AsterionDB website root address (i.e. asteriondb.yoursite.com)

    sslEnabled                If enabled SSL enabled weblinks will be generated (e.g. https://...).  Use the constants
                              OPTION_ENABLED and OPTION_DISABLED to set this value.

    streamProxyPrefix         The prefix value to be applied to streaming weblinks built for processing by a proxy server.  See the
                              AsterionDB Configuration and Installation Guide for more information.

    downloadProxyPrefix       The prefix value to be applied to download weblinks built for processing by a proxy server.  See the
                              AsterionDB Configuration and Installation Guide for more information.

    allowNewUsers             If enabled new users can be created.  User creation can be accomlished by enrollment, self-enrollment
                              or invitation.  Use the constants OPTION_ENABLED and
                              OPTION_DISABLED to set this value.

    defaultLobTablespace      The tablespace that will be used by default to store LOB (unstructured) data.

    signupPageEnabled         If enabled new users can self register by accessing an appropriate link on the login page.  Use the
                              constants OPTION_ENABLED and OPTION_DISABLED to set this
                              value.

    sharingEnabled            Use the constant OPTION_ENABLED to enable sharing of objects.

    documentationLink         The documentationLink value provides the URL that a client application can use to link to the AsterionDB
                              Documentation.  This value can be a location resolved by your local HTTP server through a redirect, a
                              direct link to the content or point to a Cloud based resource.  The default value is:

                                https://cloud-eval.asteriondb.com/objectVault/usersGuide

    secureWeblinkWebpage      The value of secureWeblinkWebpage is used when constructing links for secure content.  The URL will
                              be in the following format:

                                http(s)://you.server.com/secureWeblinkWebpage

    tempFileHandlingEnabled   A flag indicating whether temporary file redirect handling is enabled. Possible values are
                              OPTION_ENABLED and OPTION_DISABLED.

    tempFileExtensions        A JSON array of temporary file extension values.

    captureAccessDetail       If enabled, filesystem gateway access details will be captured.

*/

  function get_system_settings
  (
    p_json_parameters                 json_object_t
  )
  return clob;

/*

  function get_tablespace_list

  API Entry Point: getTablespaceList

  The get_tablespace_list function allows a client application to determine the tablespaces available to AsterionDB.

  This function can only be called by a user session that has been created by a system administrator.

  Embedded parameter values:

    There are no required parameters.

  The JSON object returned by this function contains an array of tablespace entries with the following properties:

    tablespaceName            The tablespace name.

*/

  function get_tablespace_list
  (
    p_json_parameters                 json_object_t
  )
  return clob;

/*

  function get_user_gateway_history

  API Entry Point: getUserGatewayHistory

  The get_user_gateway_history function allows a client application to retrieve the user's gateway usage history.

  Embedded parameter values:

    There are no required parameters.

  The JSON object returned by this function contains an array of streaming log entries the following properties:

    objectId                  The object_id of the object that was accessed via the file system gateway.

    objectName                The name of the object.

    creationDate              The date the gateway filename was created.

    lastAccess                The date the gateway filename was last used to access the object.

    accessMode                The access mode (read, write, read/write) of the gateway filename.

    accessCount               The number of times the gateway filename was used in an 'open' statement.

    accessLimit               The maximum number of times the gateway filename can be used in an 'open' statement.

    accessDetails             If the captureAccessDetails flag is set, this JSON array will contain entries for:

                                openTimestamp
                                closeTimestamp
                                bytesRead
                                bytesWritten

*/

  function get_user_gateway_history
  (
    p_json_parameters                 json_object_t
  )
  return clob;

  function get_user_list
  (
    p_json_parameters                 json_object_t
  )
  return clob;

/*

  function get_user_permissions

  API Entry Point: getUserPermissions

  The get_user_permissions function allows a client application to retrieve the permissions supported by AsterionDB and determine
  which permissions have been granted to a user.

  This function can only be called by a user session that has been created by a system administrator.

  Embedded parameter values:

    username                  The user whose granted permissions are to be retrieved.

  The JSON object returned by this function contains an array of system permissions with the following properties:

    permission                The system permission supported by AsterionDB.  The set of permissions returned by this function
                              varies based on the options supported by AsterionDB.

    permissionClass           The class of permissions that this specific permission is a part of.

    granted                   A flag indicating whether this system permission has been granted to the user.  Possible values are:

                                OPTION_ENABLED
                                OPTION_DISABLED

*/

  function get_user_permissions
  (
    p_json_parameters                 json_object_t
  )
  return clob;

/*

  function get_user_profile

  API Entry Point: getUserProfile

  The get_user_profile allows a client application to determine settings that pertain to the user interface and other features.

  Embedded parameter values:

    There are no required parameters.


  The JSON object returned by this function contains the following properties:

    autoQueryEnabled          The value of autoQueryEnabled, which defaults to OPTION_ENABLED, determines
                              whether the web client application should query for objects automatically.  Setting this value
                              to OPTION_DISABLED is advised when working with large data sets.

    immutableUponCreation     This flag determines whether an object is flagged as immutable upon creation.

    rowLimit                  The limit on the number of rows returned by when querying for objects.  The default limit is 9,999
                              rows.

    apiUserId                 The API exposed user ID.

    concurrentFileUploads     The number of files to be upload simultaneously via the web interface.

    grantedPermissions        The DigitalBunker specific permissions granted to a user.

*/

  function get_user_profile
  (
    p_json_parameters                 json_object_t
  )
  return clob;

/*

  function get_user_settings

  API Entry Point: getUserSettings

  The get_user_settings allows a client application to retrieve the user's settings.

  Embedded parameter values:

    There are no required parameters.

  The JSON object returned by this function contains the following properties:

    username                  The user's username.

    firstName                 The user's first name.

    middleName                The user's middle name.

    lastName                  The user's last name.

    emailAddress              The user's email address.

    accountType               The account type.  Valid values are:

                                AT_USER
                                AT_EVALUATOR
                                AT_OWNER

    sessionInactivityLimit    The inactivity limit, expressed in seconds.  A user session that exceedes the inactivity limit will
                              be terminated.

    sessionLimit              The limit on the number of concurrently active sessions the user may create.

    autoQueryEnabled          The value of autoQueryEnabled, which defaults to OPTION_ENABLED, determines
                              whether the web client application should query for objects automatically.  Setting this value
                              to OPTION_DISABLED is advised when working with large data sets.

    authMethod                The users's authorization method. Valid values are:

                                AM_PASSWORD
                                AM_AUTH_CODE
                                AM_LOGIC_URL

    immutableUponCreation     This flag determines whether an object is flagged as immutable upon creation.

    rowLimit                  The limit on the number of rows returned by when querying for objects.  The default limit is 9,999
                              rows.

    defaultTimezone           The user's default timezone (e.g. America/Los_Angeles).

    accountStatus             The user account status.  Possible values are:

                                AS_ACTIVE
                                AS_LOCKED
                                AS_UNCONFIRMED
                                AS_CHANGE_PASSWORD

    apiClientToken            The user's API Client Token.

*/

  function get_user_settings
  (
    p_json_parameters                 json_object_t
  )
  return clob;

/*

  function get_user_streaming_history

  API Entry Point: getUserStreamingHistory

  The get_user_streaming_history function allows a client application to retrieve the user's streaming history.

  Embedded parameter values:

    There are no required parameters.

  The JSON object returned by this function contains an array of streaming log entries the following properties:

    startTime                 The date and time the streaming operation started, in Unix timestamp format.

    endTime                   The date and time the streaming operation ended, in Unix timestamp format.

    serverName                The name of the DbStreamer server that performed the streaming operation.

    objectName                The object name.

    weblinkToken              The AsterionDB Secure Weblink Token, if one was used, to access the content.

    userAgent                 The browser's user-agent value.

    bytesTransmitted          The number of bytes transmitted.

    clientIpAddress           The IP address of the browser that initiated the request.

    referer                   The webpage, if one was used, to access the content.

*/

  function get_user_streaming_history
  (
    p_json_parameters                 json_object_t
  )
  return clob;

/*

  function get_users_object_is_shared_with

  API Entry Point: getUsersObjectIsSharedWith

  The get_users_object_is_shared_with function allows a client application to determine the users that an object is shared with.

  Embedded parameter values:

    objectId                  The object ID value.

  The JSON object returned by this function contains an array of user entries the following properties:

    name                      The user's name.  A concatenation of the user's first and last name.

    apiUserId                 The API exposed user ID.

*/

  function get_users_object_is_shared_with
  (
    p_json_parameters                 json_object_t
  )
  return clob;

/*

  function get_users_with_view_shared_priv

  API Entry Point: getUsersWithViewSharedPriv

  The get_users_with_view_shared_priv function allows a client application to determine the user's that are allowed to view shared
  objects.  The returned set is used to build a pick list to allow the user to share an object with other users.

  Embedded parameter values:

    There are no required parameters.

  The JSON object returned by this function contains an array of user entries the following properties:

    name                      The user's name.  A concatenation of the user's first and last name.

    apiUserId                 The API exposed user ID.

*/

  function get_users_with_view_shared_priv
  (
    p_json_parameters                 json_object_t
  )
  return clob;

/*

  function get_version_data

  API Entry Point: getVersionData

  The get_version_data function allows a client application to retrieve an object's underlying version information.

  Embedded parameter values:

    objectId                  The object ID value.

  The JSON object returned by this function contains an array of user entries the following properties:

    versionNumber             The version number.

    itemId                    The item id - object_versions.item_id.

    versionDate               The date the version was created.  Expressed in Unix timestamp format.

    sourcePath                The source path value for the versioned item.

*/

  function get_version_data
  (
    p_json_parameters                 json_object_t
  )
  return clob;

/*

  procedure grant_user_permission

  API Entry Point: grantUserPermission

  The grant_user_permission procedure allows a system administrator to grant permissions to a user.

  This function can only be called by a user session that has been created by a system administrator.

  Embedded parameter values:

    username                  The user to be granted permission.

    permission                The permission to be granted.

*/

  procedure grant_user_permission
  (
    p_json_parameters                 json_object_t
  );

/*

  procedure invalidate_obscure_filename

  API Entry Point: invalidateObscureFilename

  This function will invalidate an obscure filename thus rendering it unusable.

  Embedded parameter values:

    obscureFilename           The obscure filename to be invalidated

*/

  procedure invalidate_obscure_filename
  (
    p_json_parameters                 json_object_t
  );

/*

  function parse_source_path

  API Entry Point: parseSourcePath

  The parse_source_path procedure allows a client application to parse source path information into keyword/value pairs.

  Consider the following scenario.  There is an object in AsterionDB with the following source path information:

    /storage/dicom/images/series-0001/study-0001/image001.dcm

  One can easily see that the file system organization implies that image001.dcm is part of the series 'series-0001' and the study
  value is 'study-0001'.  If you have a keyword group called DICOM Images with keywords 'series' and 'study', we can parse the file
  system representation appropriately.

  Note: an assignment can be rejected due to object-type restrictions (i.e. a keyword-group that is restricted to certain object-types).

  Embedded parameter values:

    viewType                  The type of object view to query.  Possible values are:

                                OVT_CATALOGED
                                OVT_UNCATALOGED

    searchString              The search string to find within the source path.  The source path is matched against the beginning
                              of the search string.  In the above example, a search string of '/storage/dicom/images' would find
                              the corresponding DICOM images.

    subdirectoryKeywords      The subdirectoryKeywords value is a JSON array of keyword_id values that map each
                              subdirectory component to a keyword.  The array should have as many elements in it as the maximum
                              subdirectory depth of paths returned by restapi.search_source_path.  Consider the
                              following source path:

                                /storage/dicom/images/series-0001/study-0001/image001.dcm

                              The maximum path depth is 5.  The proper array for subdirectoryKeywords would thus contain 5 elements.
                              To map a subdirectory to a keyword, specify the appropriate keyword_id in the corresponding
                              array element.  All other array elements shall be set to null.

    filenameKeyword           To map the filename, excluding the file extension, to a keyword specify the appropriate
                              keyword_id in the filenameKeyword value.

  Embedded values in the returned JSON string value:

    rejectedAssignment        A boolean value indicating whether one or more keyword assignment was rejected due to object-type
                              restrictions.

*/

  function parse_source_path
  (
    p_json_parameters                 json_object_t
  )
  return clob;

/*

  procedure purge_api_errors

  API Entry Point: purgeApiErrors

  The purge_api_errors allows a system administrator to clear the API error log.

  This function can only be called by a user session that has been created by a system administrator.

  Embedded parameter values:

    There are no required parameters.

*/

  procedure purge_api_errors
  (
    p_json_parameters                 json_object_t
  );

/*

  procedure purge_deleted_objects

  API Entry Point: purgeDeletedObjects

  The purge_deleted_objects procedure allows a user to purge all of their deleted objects.  Once purged, the deleted objects can not
  be recovered.

  Embedded parameter values:

    There are no required parameters.

  Possible exceptions returned:

    error_logging.IMMUTABLE_OBJECT

*/

  procedure purge_deleted_objects
  (
    p_json_parameters                 json_object_t
  );

/*

  procedure remove_all_associated_keywords

  API Entry Point: removeAllAssociatedKeywords

  The remove_all_associated_keywords procedure allows a client application to remove all of the keywords associated with a set of
  objects.  Removing all keywords will cause the objects to be 'uncataloged'.

  Embedded parameter values:

    objectIds                 The objectIds value is a JSON array of object_id values.  This is the set of objects for which all
                              keywords will be removed.

  Possible exceptions returned:

    error_logging.IMMUTABLE_OBJECT

*/

  procedure remove_all_associated_keywords
  (
    p_json_parameters                 json_object_t
  );

/*

  procedure remove_associated_keywords

  API Entry Point: removeAssociatedKeywords

  The remove_associated_keywords procedure allows a client application to remove a set of keyword-value pairs from a set of objects.

  Note that the removal of keyword-value pairs may render an object uncataloged.

  Embedded parameter values:

    objectIds                 The objectIds value is a JSON array of object_id values.  This specified keyword-value pairs will be
                              unassociated from this set of objects.

    keywordValuePairs         The set of keyword-value pairs to be removed from the specified set of objects.


  Possible exceptions returned:

    error_logging.IMMUTABLE_OBJECT

*/

  procedure remove_associated_keywords
  (
    p_json_parameters                 json_object_t
  );

/*

  procedure remove_keyword_from_group

  API Entry Point: removeKeywordFromGroup

  The remove_keyword_from_group procedure allows a client application to remove a keyword from a group of keywords.

  Removing a keyword from a group may result in objects that become uncataloged.

  Embedded parameter values:

    keywordId                 The keyword in a group to be removed.

  Possible exceptions returned:

    error_logging.IMMUTABLE_OBJECT

*/

  procedure remove_keyword_from_group
  (
    p_json_parameters                 json_object_t
  );

/*

  function restapi_error

  This function is registered with DbTwig when the AsterionDB service is created. It is called when the
  DbTwig logic (in the database) detects an exception upon calling a mapped middle-tier entry-point.

  All error information is to be accessed by calling utl_call_stack.

  The returned json object shall contain an key/value pair for 'errorId' The errorId, if not null, will
  be concatenated by the DbTwig logic to form a string that says:

    'Please reference error ID ... when contacting support.'


  function restapi_error
  (
    p_json_parameters                 api_errors.json_parameters%type,    -- The HTTP request JSON parameters, if available
    p_service_name                    varchar2,
    p_component_name                  varchar2
  )
  return json_object_t;
*/

/*

  function restapi_error

  API Entry Point: restapiError

  This function is exposed through dbTwig to federated services so that they can log their errors.

  It is a pass-through function to the version detailed above.


  function restapi_error
  (
    p_json_parameters                 json_object_t
  )
  return clob;
*/


/*

  procedure restore_objects

  API Entry Point: restoreObjects

  The restore_objects function allows a client application to restore objects that have been deleted.

  Embedded parameter values:

    objectIds                 The set of objects to be restored.

*/

  procedure restore_objects
  (
    p_json_parameters                 json_object_t
  );

/*

  procedure revoke_all_permissions

  API Entry Point: revokeAllPermissions

  The revoke_all_permissions procedure allows a system administrator to revoke all permissions from a user.

  This function can only be called by a user session that has been created by a system administrator.

  Embedded parameter values:

    username                  The user that will have all privileges revoked.

*/

  procedure revoke_all_permissions
  (
    p_json_parameters                 json_object_t
  );

/*

  procedure revoke_user_permission

  API Entry Point: revokeUserPermission

  The revoke_user_permission procedure allows a system administrator to revoke a permission from a user.

  This procedure can only be called by a user session that has been created by a system administrator.

  Embedded parameter values:

    username                  The user that will have a privilege revoked.

    permission                The permission to be revoked.  Possible permission values are found in the
                              system_permissions.permission table.

*/

  procedure revoke_user_permission
  (
    p_json_parameters                 json_object_t
  );

/*

  function search_source_path

  API Entry Point: searchSourcePath

  The search_source_path function allows a client application to search a source path for matching objects.  This function is used
  by the AsterionDB path parsing functionality to provide a list of matching objects for a given source path. The list of matching
  objects is aggregated by source path.

  Embedded parameter values:

    viewType                  The type of object view to query.  Possible values are:

                                OVT_CATALOGED
                                OVT_UNCATALOGED

  The JSON object returned by this function contains the following entries:

    objectCount               The number of objects found.

    objectTypeIds             A array of object_type_id values representing the type of objects found.

    sourcePaths               An array of source paths found - with the filename component parsed out.

*/

  function search_source_path
  (
    p_json_parameters                 json_object_t
  )
  return clob;

/*

  procedure send_password_reset_token

  API Entry Point: sendPasswordResetToken

  The send_password_reset_token procedure allows a client application to generate a unique weblink that will allow an
  unauthenticated user (i.e. not logged in) to recover their password.  This function requires outbound SMTP email support to
  be enabled.  The AsterionDB system will send an email to the user with a weblink that can be used to access a password reset
  page.

  This procedure is callable by unauthenticated users.  It supports password recovery when the user has forgotten their password.
  The application calling this procedure should communicate to the user that a password reset email will be sent to the specified email
  address.

  Note that if the email address is not registered in the system, a reset email will not be sent.  This procedure will not
  inform the caller if the email address is valid or not.

  The calling application should indicate to the user that an email will be sent to the specified address if it is valid.

  Embedded parameter values:

    emailAddress              The user's email address.

*/

  procedure send_password_reset_token
  (
    p_json_parameters                 json_object_t
  );

/*

  procedure set_capture_access_detail

  API Entry Point: setCaptureAccessDetail

  The set_capture_details procedure allows a user to set the value of the vault_objects.capture_access_detail flag.
  A value of 'Y' specifies that the details for all gateway access operations on an object are to be captured.
  This procedure can only be called if object_vault_profile.capture_access_detail is 'N'.

  Embedded parameter values:

    objectId                  The object-id of the object for which all gateway access details will be captured.

    captureAccessDetail       The desired value of vault_objects.capture_access_detail flag.

  Possible exceptions returned:

    error_logging.ACTION_DISALLOWED

*/

  procedure set_capture_access_detail
  (
    p_json_parameters                 json_object_t
  );

/*

  procedure set_immutable_state

  API Entry Point: setImmutableState

  The set_immutable_state procedure allows a user application to set the immutable state for a group of objects.

  Embedded parameter values:

    objectIds                 The group of objects to have the immutable_object or immutable_keywords set to the new state.

    objectOrKeywords          An indication as to which immutable property to set, 'object' for immutable_object or 'keywords'
                              for immutable_keywords. Setting immutable_object to 'Y' prevents any change to data, creation of
                              new versions and the deletion or the restoration of an object.

    newState                  The value to set the immutable property to: 'Y' or 'N'.

*/

  procedure set_immutable_state
  (
    p_json_parameters                 json_object_t
  );

/*

  procedure set_keyword_value

  API Entry Point: setKeywordValue

  The set_keyword_value procedure allows a user application to set a keyword value for a group of objects.

  Embedded parameter values:

    objectIds                 The group of objects to have a keyword value set for.

    keywordId                 The keyword in a group that will have a value set.

    keywordValue              The keyword value.

    oldValueId                If this operation is to set the value of an existing keyword/value pair the prior keyword value id is
                              specified by the oldValueId parameter.

  Possible exceptions returned:

    error_logging.IMMUTABLE_OBJECT

*/

  procedure set_keyword_value
  (
    p_json_parameters                 json_object_t
  );

/*

  procedure set_share_status

  API Entry Point: setShareStatus

  The set_share_status procedure allows a user application to set the share status for a group of objects.

  Embedded parameter values:

    objectIds                 The group of objects to have the share status set for.

    shareStatus               The share status that all specified objects will be set to.  Possible values are:

                                SHS_NOT_SHARED
                                SHS_SHARE_WITH_ALL
                                SHS_SHARE_WITH_USERS

  Possible exceptions returned:

    error_logging.PERMISSION_NOT_GRANTED
    error_logging.OBJECT_NOT_FOUND
    error_logging.SHARING_DISABLED

*/

  procedure set_share_status
  (
    p_json_parameters                 json_object_t
  );

/*

  procedure share_objects_with_users

  API Entry Point: shareObjectsWithUsers

  The share_objects_with_users allows a user application to specify the users that a group of objects are to be shared with.  This
  function is called after setting the share status for the objects of concern to SHS_SHARE_WITH_USERS.

  Embedded parameter values:

    objectIds                 The group of objects to be shared.

    apiUserIds                The api_user_id values of the users that the objects will be shared with.

  Possible exceptions returned:

    error_logging.PERMISSION_NOT_GRANTED
    error_logging.OBJECT_NOT_FOUND
    error_logging.SHARING_DISABLED

*/

  procedure share_objects_with_users
  (
    p_json_parameters                 json_object_t
  );

/*

  POC feature.  Document in dedicated package for DbObscura value added feature.
*/

  procedure spawn_helper_application
  (
    p_json_parameters                 json_object_t
  );

/*

  procedure transform_to_versioned_object

  API Entry Point: transformToVersionedObject

  The transform_to_versioned_object procedure allows a client application to enable version tracking for an object.

  Embedded parameter values:

    objectId                  The object to be transformed into a versioned object.

  Possible exceptions returned:

    error_logging.IMMUTABLE_OBJECT
    error_logging.UNABLE_TO_TRANSFORM

*/

  procedure transform_to_versioned_object
  (
    p_json_parameters                 json_object_t
  );

/*

  procedure update_keyword_group

  API Entry Point: updateKeywordGroup

  The update_keyword_group procedure allows a client application to update a keyword group's settings.

  Embedded parameter values:

    keywordGroup              The keyword group's name.

    keywordGroupId            The keyword group's ID value.

    description               A description of the keyword group.

    objectTypeIds             The objectTypeIds parameter is an embedded JSON array of object_type_id values.  This parameter is
                              used to specify the object types that this keyword group will be restricted to.

*/

  procedure update_keyword_group
  (
    p_json_parameters                 json_object_t
  );

/*

  procedure update_keyword

  API Entry Point: updateKeyword

  The update_keyword_in_a_group procedure allows a client application to update the settings for a keyword that is part of a group.

  Embedded parameter values:

    keywordId          The keywords.keyword_id value.

    userInputHandling         The userInputHandling value governs how the client interface is to handle user input for this keyword
                              value.  Possible values are:

                                UIH_NO_SUGGESTIONS
                                UIH_STATIC_LIST
                                UIH_DYNAMIC_LIST

*/

  procedure update_keyword
  (
    p_json_parameters                 json_object_t
  );

/*

  function update_object_type

  API Entry Point: updateObjectType

  The update_object_type procedure allows a system administrator to update the settings for an object type.

  This procedure can only be called by a user session that has been created by a system administrator.

  Embedded parameter values:

    objectTypeId              The object_types.object_type_id value.

    objectType                The object_types.object_type value.

    tableName                 The object_types.table_name value.  This is the table that is used to store the objects.

    columnName                The object_types.column_name value.  This is the name of the column that is used to store the object
                              data.

    dataType                  The object_types.data_type value.

    description               The object_types.description value.

    htmlAcceptValue           The htmlAcceptValue parameter allows you to specify the <input> accept attribute value for a specific
                              object. This value is used to limit the types of files that can be uploaded.  Search the web for
                              HTML attribute:accept for further information.

    fileExtensions            The fileExtensions parameter is a JSON array with the following properties:

      extensionId               The extension_id of the file extension.  Omit or set this value to null to create a new file extension.

      fileExtension             The file extension.

      mimeType                  The mime type associated with the file extension. The default value is application/octet-stream.
                                This value is required.

      htmlElement               The HTML element (e.g. <object>) used to display the object, if any.  This value can be set to null.

  Embedded values in the returned JSON string value:

    fileExtensions            This is an array of objects that allows you to determine the extensionId assigned to each
                              newly created fileExtension. Each array element has the following key/value pairs:

      fileExtension             The fileExtension

      extensionId               The fileExtensionId

  Possible exceptions returned:

    error_logging.ACTION_DISALLOWED

*/

  function update_object_type
  (
    p_json_parameters                 json_object_t
  )
  return clob;

/*

  procedure update_object_vault_profile

  API Entry Point: updateObjectVaultProfile

  The update_object_vault_profile procedure allows a system administrator to update the AsterionDB profile.

  This procedure can only be called by a user session that has been created by a system administrator.

  Embedded parameter values:

    profileName               The AsterionDB system profile name.

    websiteRootAddress        The AsterionDB website root address (i.e. asteriondb.yoursite.com)

    allowNewUsers             If enabled new users can be created.  User creation can be accomlished by enrollment, self-enrollment
                              or invitation.  Use the constants OPTION_ENABLED and
                              OPTION_DISABLED to set this value.

    defaultLobTablespace      The tablespace that will be used by default to store LOB (unstructured) data.

    sharingEnabled            Use the constant OPTION_ENABLED to enable sharing of objects.

    passwordStrength          The password strength that will be enforced. Valid integer values are:

                                2 - Average
                                3 - Strong
                                4 - Very Strong

    captureAccessDetail       If enabled, filesystem gateway access details will be captured.

    tempFileHandlingEnabled   A flag indicating whether temporary file redirect handling is enabled. Possible values are
                              OPTION_ENABLED and OPTION_DISABLED.

    tempFileExtensions        A JSON array of temporary file extension values.

*/

  procedure update_object_vault_profile
  (
    p_json_parameters                 json_object_t
  );

/*

  procedure update_system_permission

  API Entry Point: updateSystemPermission

  The update_system_permission procedure allows a system administrator to update a system permission's properties.

  This procedure can only be called by a user session that has been created by a system administrator.

  Embedded parameter values:

    permissionId              The system permission_id value.

    grantedByDefault          A flag indicating if the system permission is granted by default.  Possible values are
                              OPTION_ENABLED and OPTION_DISABLED.

*/

  procedure update_system_permission
  (
    p_json_parameters                 json_object_t
  );

/*

  procedure update_user_info

  API Entry Point: updateUserInfo

  The update_user_info procedure allows a client application to update a user's information.

  Embedded parameter values:

    firstName                 The user's first name.

    middleName                The user's middle name/initial.

    lastName                  The user's last name.

*/

  procedure update_user_info
  (
    p_json_parameters                 json_object_t
  );

/*

  procedure update_user_preferences

  API Entry Point: updateUserPreferences

  The update_user_preferences procedure allows a client application to update a user's preferences.

  Embedded parameter values:

    autoQueryEnabled          The value of the autoQueryEnabled maps to object_vault_users.auto_query_enabled.

    authMethod                The users's authorization method. Valid values are:

                                AM_PASSWORD
                                AM_AUTH_CODE
                                AM_LOGIC_URL

    defaultTimezone           The user's default timezone (e.g. America/Los_Angeles).

    concurrentFileUploads     The number of files to be upload simultaneously via the web interface.

    immutableUponCreation     This flag determines whether an object is flagged as immutable upon creation.

    rowLimit                  The maximum number of rows to return (for objects, streaming/gateway history etc).

*/

  procedure update_user_preferences
  (
    p_json_parameters                 json_object_t
  );

/*

  procedure update_version_settings

  API Entry Point: updateVersionSettings

  The update_version_settings procedure allows a client application to update the versioning settings for an object.

  Embedded parameter values:

    objectId                  The object_id of the object to update.

    versionsToRetain          The number of versions to retain.  Note that the data for trimmed versions is removed.
                              The associated metadata (links, access history) is retained.  Set this value to
                              UNLIMITED to allow for the retention of an unlimited number of
                              versions.  The value can not be set to zero.

    versionsHaveSameName      This value determines whether a newly uploaded version's object name must match
                              the existing object's name.  Use the constants OPTION_ENABLED and
                              OPTION_DISABLED to set this value.
*/

  procedure update_version_settings
  (
    p_json_parameters                 json_object_t
  );

/*

  function validate_secure_weblink_password

  API Entry Point: validateSecureWeblinkPassword

  The validate_secure_weblink_password function will validate a secure weblink that is being used to access content.  The secure
  weblink is generated by a call to restapi.generate_secure_weblink.

  Assigning a password to a secure weblink is an option that can be selected at the time that the weblink is generated.  If a
  password was assigned at the time the weblink was generated, the weblink and password must be validated upon use by calling this
  function.

  Embedded parameter values:

    webliknkToken             The weblink token generated by a call to restapi.generate_secure_weblink.

    weblinkPassword           The weblink password.

  The JSON object returned by this function contains the following properties:

    secureStream              The URL that is used to access the secure content.

  Possible exceptions returned:

    error_logging.INVALID_PASSWORD

*/

  function validate_secure_weblink_password
  (
    p_json_parameters                 json_object_t
  )
  return clob;

/*

  procedure validate_session

  API Entry Point: validateSession

  This procedure is used by DbTwig to check session validation for every API call.

  This procedure is not to be called by a client applications.

*/

  procedure validate_session
  (
    p_json_parameters                 json_object_t,
    p_required_authorization_level    middle_tier_map.required_authorization_level%type,
    p_allow_blocked_session           middle_tier_map.allow_blocked_session%type
  );

end restapi;
`}        
      </CodeBlock>
      <SectionHeading id="entry-points">API Entry Points</SectionHeading>
<<<<<<< HEAD
=======
      <div className="relative my-6">
        <Search className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search entry points by name or description..."
          className="w-full pl-12 pr-4 py-3 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-colors"
        />
      </div>
      <p className="text-sm text-gray-500 mb-6">
        Showing {filtered.length} of {restApiEntries.length} entry points
      </p>

      {filtered.length === 0 ? (
        <p className="text-gray-600 py-8 text-center">No entry points match &ldquo;{query}&rdquo;.</p>
      ) : (
        <div className="space-y-4">
          {filtered.map((e) => (
            <div
              id={e.ep}
              key={e.ep}
              className="scroll-mt-24 rounded-lg border border-gray-200 bg-white p-5 hover:border-blue-300 hover:shadow-sm transition-all"
            >
              <div className="flex flex-wrap items-center gap-3 mb-2">
                <code className="text-blue-700 font-semibold text-base">{e.ep}</code>
                <span
                  className={`text-xs font-medium uppercase tracking-wide rounded-full px-2.5 py-0.5 ${
                    e.kind === 'procedure' ? 'bg-amber-50 text-amber-700' : 'bg-emerald-50 text-emerald-700'
                  }`}
                >
                  {e.kind || 'function'}
                </span>
                <code className="text-xs text-gray-500 font-mono">{e.pl}</code>
              </div>
              <p className="text-gray-700 text-sm leading-relaxed">{e.desc}</p>
              {e.params && e.params.length > 0 && (
                <div className="mt-4">
                  <h4 className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-2">Parameters</h4>
                  <dl className="rounded-md border border-gray-200 divide-y divide-gray-200 overflow-hidden">
                    {e.params.map((p) => (
                      <div key={p.name} className="grid grid-cols-1 sm:grid-cols-[minmax(0,10rem)_1fr] gap-1 sm:gap-4 px-3 py-2 bg-gray-50">
                        <dt className="font-mono text-xs text-blue-700">{p.name}</dt>
                        <dd className="text-sm text-gray-700">{p.desc}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}
              {e.returns && e.returns.length > 0 && (
                <div className="mt-4">
                  <h4 className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-2">Returns</h4>
                  <dl className="rounded-md border border-gray-200 divide-y divide-gray-200 overflow-hidden">
                    {e.returns.map((r) => (
                      <div key={r.name} className="grid grid-cols-1 sm:grid-cols-[minmax(0,10rem)_1fr] gap-1 sm:gap-4 px-3 py-2 bg-emerald-50/40">
                        <dt className="font-mono text-xs text-emerald-700">{r.name}</dt>
                        <dd className="text-sm text-gray-700">{r.desc}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
>>>>>>> 0329d4cf8d5b5ceb44e043aa2898dee374e5b9f7
    </SupportPage>
  );
};

export default RestApiPage;
