/*
  What the Comfy Registry scanner is known to look for.

  Comfy-Org keeps its rules private. The three python_* rules are rebuilt from
  the reports it attached to OmniCam 0.1.0 - 0.4.1: rule and string names are
  the Registry's, so a line here can be compared with a line there. Strings
  named $own_* and the omnicam_* rules are ours, and wider on purpose.

  `extension` is set by registry_yara_scan.py for each file.
*/

rule python_network_operations
{
    meta:
        description = "Network operations and possible data exfiltration"
        source = "registry"
    strings:
        $http1 = /requests\.(get|post|put|patch|delete|head|request)\(/ nocase
        $http5 = "aiohttp.ClientSession"
        $socket3 = ".connect("
        $socket4 = ".bind("
        $socket5 = ".listen("
        $socket_stage_recv = /connection\.(send|recv)\(/
        $own_http = /\b(urllib\.request|http\.client|httpx\.|urlopen\()/
        $own_socket = /\bsocket\.(socket|create_connection)\(/
    condition:
        // The Registry also names tempfile.gettempdir( ($encoded_stage_temp), but
        // only ever next to one of these.
        any of them
}

rule python_environment_manipulation
{
    meta:
        description = "Reads or changes environment variables"
        source = "registry"
    strings:
        $env_read2 = "os.environ.get("
        $own_env = /\bos\.(getenv\(|putenv\(|environ\[)/
    condition:
        any of them
}

rule python_bytecode_manipulation
{
    meta:
        description = "Bytecode manipulation and import evasion"
        source = "registry"
    strings:
        $importlib_direct = "importlib.import_module("
        $own_import = /\b(__import__|marshal\.loads|types\.CodeType)\(/
    condition:
        any of them
}

rule omnicam_python_execution
{
    meta:
        description = "Runs a process, code from text, or an unsafe loader"
        source = "omnicam"
    strings:
        $process = /\b(subprocess\.|os\.(system|popen|exec[lv]p?e?|spawn[lv]p?e?)\(|create_subprocess_(exec|shell)\()/
        $code = /(^|[^\w.])(eval|exec)\(/
        $loader = /\b(pickle\.loads?|torch\.load|yaml\.load|ctypes\.(CDLL|windll|cdll))\b/
        $install = /\bpip3?["', ]+install\b/
    condition:
        extension == ".py" and any of them
}

rule omnicam_script_execution
{
    meta:
        description = "Builds JavaScript from text"
        source = "omnicam"
    strings:
        $code = /(^|[^\w.$])eval\(/
        $function = /\bnew Function\(/
    condition:
        extension == ".js" and any of them
}
