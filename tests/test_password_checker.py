"""Test unitari per il modulo password_checker."""

import io
import unittest
from contextlib import redirect_stdout
from unittest.mock import patch

from password_checker import (
    chiedi_password,
    contiene_maiuscola,
    contiene_numero,
    ha_lunghezza_minima,
    verifica_password,
)


class TestPasswordChecker(unittest.TestCase):
    def test_ha_lunghezza_minima(self) -> None:
        self.assertFalse(ha_lunghezza_minima(""))
        self.assertFalse(ha_lunghezza_minima("Ab1cdef"))
        self.assertTrue(ha_lunghezza_minima("Ab1cdefg"))
        self.assertTrue(ha_lunghezza_minima("PasswordMoltoLunga1"))

    def test_contiene_numero(self) -> None:
        self.assertFalse(contiene_numero(""))
        self.assertFalse(contiene_numero("PasswordSenzaNumeri"))
        self.assertTrue(contiene_numero("Password1"))
        self.assertTrue(contiene_numero("0"))

    def test_contiene_maiuscola(self) -> None:
        self.assertFalse(contiene_maiuscola(""))
        self.assertFalse(contiene_maiuscola("password123"))
        self.assertTrue(contiene_maiuscola("Password123"))
        self.assertTrue(contiene_maiuscola("Z"))

    def test_verifica_password_valida(self) -> None:
        self.assertEqual(verifica_password("Sicura123"), [])

    def test_verifica_password_errori_multipli(self) -> None:
        errori = verifica_password("abc")
        self.assertEqual(len(errori), 3)

    def test_verifica_password_singolo_errore(self) -> None:
        self.assertEqual(len(verifica_password("Sicuraaa")), 1)
        self.assertEqual(len(verifica_password("sicura12")), 1)
        self.assertEqual(len(verifica_password("Sic1")), 1)

    @patch("builtins.input", side_effect=["debole", "SoloLettere", "senzamaiusc1", "Valida123"])
    def test_chiedi_password_ripete_fino_a_valida(self, mock_input) -> None:
        buffer = io.StringIO()
        with redirect_stdout(buffer):
            risultato = chiedi_password()

        self.assertEqual(risultato, "Valida123")
        self.assertEqual(mock_input.call_count, 4)
        self.assertIn("Password non valida:", buffer.getvalue())


if __name__ == "__main__":
    unittest.main()
