# Disposable source extract from AgentField 1d83dbb9ec886db99a0401f6d6ce67f594f2c4ea.
# sdk/python/agentfield/harness/_schema.py lines 112-207.
# Standard library only, no provider, no network, strict-validator stand-in.
import json
import re
import tempfile
import unittest
from pathlib import Path
from typing import Any, Optional

def cosmetic_repair(raw: str) -> str:
    """Attempt cosmetic repair of malformed JSON.

    Handles the most common failure modes:
    1. Markdown fences (```json ... ```)
    2. Leading/trailing whitespace and text
    3. Trailing commas before closing brackets
    4. Truncated closing brackets/braces
    """
    text = raw.strip()

    fence_match = re.match(r"^```(?:json)?\s*\n(.*?)```\s*$", text, re.DOTALL)
    if fence_match:
        text = fence_match.group(1).strip()

    if text and text[0] not in "{[":
        for idx, char in enumerate(text):
            if char in "{[":
                text = text[idx:]
                break

    text = re.sub(r",\s*([}\]])", r"\1", text)

    open_braces = text.count("{") - text.count("}")
    open_brackets = text.count("[") - text.count("]")
    if open_braces > 0 or open_brackets > 0:
        text += "]" * open_brackets + "}" * open_braces

    return text


def read_and_parse(file_path: str) -> Optional[Any]:
    """Read a JSON file and parse it. Returns parsed object or None."""
    try:
        with open(file_path, "r", encoding="utf-8") as file_obj:
            content = file_obj.read()
        if not content.strip():
            return None
        return json.loads(content)
    except (FileNotFoundError, json.JSONDecodeError, OSError):
        return None


def read_repair_and_parse(file_path: str) -> Optional[Any]:
    """Read, cosmetically repair, and parse a JSON file. Returns parsed object or None."""
    try:
        with open(file_path, "r", encoding="utf-8") as file_obj:
            content = file_obj.read()
        if not content.strip():
            return None
        repaired = cosmetic_repair(content)
        return json.loads(repaired)
    except (FileNotFoundError, json.JSONDecodeError, OSError):
        return None


def validate_against_schema(data: Any, schema: Any) -> Any:
    """Validate parsed data against a schema. Returns validated instance.

    Supports:
    - Pydantic v2 BaseModel (model_validate)
    - Pydantic v1 BaseModel (parse_obj)
    - dict schema (no validation, returns data as-is)
    """
    if isinstance(schema, dict):
        return data
    if hasattr(schema, "model_validate"):
        return schema.model_validate(data)
    if hasattr(schema, "parse_obj"):
        return schema.parse_obj(data)
    raise TypeError(f"Cannot validate against schema type: {type(schema).__name__}")


def parse_and_validate(file_path: str, schema: Any) -> Optional[Any]:
    """Full parse+validate pipeline: read -> parse -> validate.

    Layer 1: Direct parse + validate
    Layer 2: Cosmetic repair + parse + validate
    Returns validated instance or None.
    """
    data = read_and_parse(file_path)
    if data is not None:
        try:
            return validate_against_schema(data, schema)
        except Exception:
            pass

    data = read_repair_and_parse(file_path)
    if data is not None:
        try:
            return validate_against_schema(data, schema)
        except Exception:
            pass

    return None


SCHEMA = {"type": "object", "properties": {"status": {"enum": ["ok"]}},
          "required": ["status"], "additionalProperties": False}


class StrictParser:
    @staticmethod
    def model_validate(value):
        if value != {"status": "ok"}:
            raise ValueError("invalid")
        return value


class SchemaProbe(unittest.TestCase):
    def parse(self, content, schema):
        with tempfile.TemporaryDirectory() as directory:
            p = Path(directory) / "output.json"
            p.write_text(content, encoding="utf-8")
            return parse_and_validate(str(p), schema)

    def test_plain_dict_missing_required(self):
        self.assertEqual(self.parse("{}", SCHEMA), {})

    def test_plain_dict_enum_extra(self):
        self.assertEqual(self.parse('{"status":"bad","extra":1}', SCHEMA),
                         {"status": "bad", "extra": 1})

    def test_strict_parser_rejects(self):
        self.assertIsNone(self.parse('{"status":"bad"}', StrictParser))

    def test_direct_parse_preserves_string(self):
        self.assertEqual(self.parse('{"text":"x,}"}', {}), {"text": "x,}"})

    def test_repair_changes_string(self):
        self.assertEqual(self.parse('{"text":"x,}",}', {}), {"text": "x}"})

    def test_truncation_repaired(self):
        self.assertEqual(self.parse('{"status":"ok"', StrictParser), {"status": "ok"})


if __name__ == "__main__":
    unittest.main(verbosity=2)
