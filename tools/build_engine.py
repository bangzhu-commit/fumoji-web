"""Build the legacy Kotlin/JS engine and its private runtime into one browser script."""
import argparse
import os
import subprocess
import tempfile
from pathlib import Path
from zipfile import ZipFile

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("source", type=Path, help="Fmj/fmj_kt/src in the upstream checkout")
parser.add_argument("compiler", type=Path, help="kotlinc directory from Kotlin 1.6.21")
parser.add_argument("output", type=Path, help="destination js/fmj.core.v2.js in a test checkout")
args = parser.parse_args()

compiler = args.compiler.resolve()
launcher = "kotlinc-js.bat" if os.name == "nt" else "kotlinc-js"
output = args.output.resolve()
with tempfile.TemporaryDirectory(dir=output.parent) as workspace:
    # The plain module gets its browser export name from this intermediate filename.
    module = Path(workspace) / "fmj.core.js"
    subprocess.run([str(compiler / "bin" / launcher), "-J-Xmx2g", str(args.source.resolve()),
                    "-module-kind", "plain", "-main", "call", "-output", str(module)], check=True)
    with ZipFile(compiler / "lib" / "kotlin-stdlib-js.jar") as archive:
        runtime = archive.read("kotlin.js")
    result = Path(workspace) / "bundle.js"
    result.write_bytes(
        b"(function () {\nvar scope = {};\n(function () {\n" + runtime
        + b"\n}).call(scope);\n(function (kotlin) {\n" + module.read_bytes()
        + b"\n}).call(window, scope.kotlin);\n})();\n"
    )
    result.replace(output)
print(output)
